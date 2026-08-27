import { AnalysisProgressEvent, AnalysisResult, ExtractedEntity, RiskLevel, Scene } from '../src/types';
import { extractEntitiesFromScene, conductResearchPass, conductCriticPass, checkIsWithin18Months } from './gemini';
import { preclearedRegistry } from './precleared';
import { researchCache } from './cache';

// Guardrail caps
const MAX_SCRIPT_LENGTH = 15000;
const MAX_SCENES = 6;
const MAX_ENTITIES_PER_SCENE = 6;
const MAX_TOTAL_ENTITIES = 15;

export interface ParseOptions {
  onProgress?: (event: AnalysisProgressEvent) => void;
}

/**
 * Splits raw screenplay text into scenes based on standard sluglines.
 */
export function parseScreenplayScenes(scriptText: string): { slugline: string; rawText: string }[] {
  const lines = scriptText.trim().split('\n');
  const scenes: { slugline: string; rawText: string }[] = [];

  const slugRegex = /^(INT\.|EXT\.|INT\.\/EXT\.|EXT\.\/INT\.|I\/E\.|SCENE\s+\d+)/i;

  let currentSlug = '';
  let currentLines: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (slugRegex.test(trimmed)) {
      if (currentSlug || currentLines.length > 0) {
        scenes.push({
          slugline: currentSlug || 'SCENE 1 – UNTITLED',
          rawText: currentLines.join('\n').trim()
        });
      }
      currentSlug = trimmed;
      currentLines = [line];
    } else {
      currentLines.push(line);
    }
  }

  if (currentSlug || currentLines.length > 0) {
    scenes.push({
      slugline: currentSlug || 'SCENE 1 – GENERAL',
      rawText: currentLines.join('\n').trim()
    });
  }

  return scenes.length > 0 ? scenes : [{ slugline: 'SCENE 1 – SCRIPT', rawText: scriptText.trim() }];
}

/**
 * Executes full Clearance Compass triage pipeline.
 */
export async function runClearancePipeline(
  scriptText: string,
  scriptTitle = 'Screenplay Submission',
  options: ParseOptions = {}
): Promise<AnalysisResult> {
  const todayIsoDate = new Date().toISOString().split('T')[0];
  const { onProgress } = options;

  let costGuardrailsTriggered = false;
  let truncatedScript = scriptText;
  if (scriptText.length > MAX_SCRIPT_LENGTH) {
    truncatedScript = scriptText.slice(0, MAX_SCRIPT_LENGTH);
    costGuardrailsTriggered = true;
  }

  onProgress?.({
    type: 'start',
    message: `Initializing Clearance Compass triage for "${scriptTitle}" (Reference Date: ${todayIsoDate})...`
  });

  const parsedScenes = parseScreenplayScenes(truncatedScript);
  const cappedScenes = parsedScenes.slice(0, MAX_SCENES);
  if (parsedScenes.length > MAX_SCENES) {
    costGuardrailsTriggered = true;
  }

  const resultScenes: Scene[] = [];
  let totalEntitiesProcessed = 0;

  for (let sIdx = 0; sIdx < cappedScenes.length; sIdx++) {
    const rawScene = cappedScenes[sIdx];
    const sceneNumber = sIdx + 1;

    onProgress?.({
      type: 'scene_start',
      sceneIndex: sIdx,
      message: `Analyzing Scene ${sceneNumber}: ${rawScene.slugline}...`
    });

    const scene: Scene = {
      sceneNumber,
      slugline: rawScene.slugline,
      rawText: rawScene.rawText,
      entities: [],
      status: 'processing'
    };

    try {
      // Step 1: Extract entities
      const rawEntities = await extractEntitiesFromScene(rawScene.slugline, rawScene.rawText);
      const cappedEntities = rawEntities.slice(0, MAX_ENTITIES_PER_SCENE);

      for (let eIdx = 0; eIdx < cappedEntities.length; eIdx++) {
        if (totalEntitiesProcessed >= MAX_TOTAL_ENTITIES) {
          costGuardrailsTriggered = true;
          break;
        }

        const rawEnt = cappedEntities[eIdx];
        totalEntitiesProcessed++;

        onProgress?.({
          type: 'entity_extracted',
          sceneIndex: sIdx,
          entityIndex: eIdx,
          entityName: rawEnt.name,
          message: `Extracted: "${rawEnt.name}" (${rawEnt.category}). Initiating rights check...`
        });

        // Step 2: Check Precleared Registry first
        const preclearedMatch = preclearedRegistry.findMatch(rawEnt.name);
        if (preclearedMatch) {
          const clearedEntity: ExtractedEntity = {
            id: `ent-${sceneNumber}-${eIdx + 1}`,
            name: rawEnt.name,
            category: rawEnt.category || preclearedMatch.category,
            sceneNumber,
            sceneSlug: rawScene.slugline,
            sceneSnippet: rawEnt.snippet,
            isPrecleared: true,
            preclearedLicense: preclearedMatch,
            resolved: true,
            riskLevel: 'CLEARED',
            confidence: 1.0,
            rightsHolder: preclearedMatch.holder,
            clearanceTypeNeeded: 'Precleared / Internal Verification',
            summaryFinding: `PRECLEARED LICENSE DETECTED: License Ref ${preclearedMatch.licenseRef} on file. ${preclearedMatch.note}`,
            legalConsiderations: [
              `Precleared internal match under license ${preclearedMatch.licenseRef}.`,
              `Agreement Type: ${preclearedMatch.agreementType} (Signed: ${preclearedMatch.signedDate}).`,
              `Territory: ${preclearedMatch.territory}; Media: ${preclearedMatch.media}.`
            ],
            actionItems: [
              `Verify cue usage conforms with license terms in ${preclearedMatch.licenseRef}.`,
              `Ensure contractually required credit lines are added to end titles.`
            ],
            rounds: [],
            cached: true,
            evidenceDateAgeDays: 0
          };

          scene.entities.push(clearedEntity);
          onProgress?.({
            type: 'entity_completed',
            sceneIndex: sIdx,
            entityIndex: eIdx,
            entityName: rawEnt.name,
            message: `✓ PRECLEARED: "${rawEnt.name}" matched license ${preclearedMatch.licenseRef} instantly.`
          });
          continue;
        }

        // Step 3: Check Cache
        const cachedEntity = researchCache.get(rawEnt.name, rawEnt.category, rawEnt.snippet, todayIsoDate);
        if (cachedEntity) {
          scene.entities.push({
            ...cachedEntity,
            id: `ent-${sceneNumber}-${eIdx + 1}`,
            sceneNumber,
            sceneSlug: rawScene.slugline,
            sceneSnippet: rawEnt.snippet
          });
          onProgress?.({
            type: 'entity_completed',
            sceneIndex: sIdx,
            entityIndex: eIdx,
            entityName: rawEnt.name,
            message: `⚡ CACHE HIT: Loaded verified research for "${rawEnt.name}".`
          });
          continue;
        }

        // Step 4: Multi-Round Researcher + Critic Loop (capped at 2 rounds)
        try {
          const rounds = [];
          let currentQuery: string | undefined = undefined;
          let currentAngle: string | undefined = undefined;
          let latestResearch: any = null;
          let latestCritic: any = null;
          let resolved = false;

          for (let r = 1; r <= 2; r++) {
            onProgress?.({
              type: 'research_round',
              sceneIndex: sIdx,
              entityIndex: eIdx,
              entityName: rawEnt.name,
              round: r,
              message: `Round ${r}/2: Researching rights & precedents for "${rawEnt.name}"...`
            });

            // Researcher pass
            const researchResult = await conductResearchPass(
              rawEnt.name,
              rawEnt.category,
              rawEnt.snippet,
              r,
              currentQuery,
              currentAngle
            );
            latestResearch = researchResult;

            onProgress?.({
              type: 'critic_round',
              sceneIndex: sIdx,
              entityIndex: eIdx,
              entityName: rawEnt.name,
              round: r,
              message: `Round ${r}/2: Critic reviewing source corroboration and 18-month freshness vs ${todayIsoDate}...`
            });

            // Critic pass (Grounding with current real date)
            const criticReview = await conductCriticPass(
              rawEnt.name,
              rawEnt.category,
              researchResult.researcherSummary,
              researchResult.sources,
              todayIsoDate,
              r
            );
            latestCritic = criticReview;

            rounds.push({
              round: r,
              query: researchResult.query,
              searchAngle: researchResult.searchAngle,
              researcherSummary: researchResult.researcherSummary,
              sources: researchResult.sources,
              independentSourceCount: researchResult.sources.length,
              criticReview
            });

            if (criticReview.acceptedAsConfident && criticReview.confidence >= 0.70) {
              resolved = true;
              break;
            }

            // Prepare reformulation for round 2 if needed
            if (r === 1 && criticReview.proposedReformulation) {
              currentQuery = criticReview.proposedReformulation;
              currentAngle = `Critic-directed retry: ${criticReview.critique.slice(0, 100)}`;
            }
          }

          // Determine final risk classification
          let finalRisk: RiskLevel;
          if (resolved) {
            finalRisk = latestResearch?.suggestedRiskLevel || 'LOW';
          } else {
            // Critical Lesson #2: Unresolved without confidence -> UNRESOLVED / NEEDS REVIEW
            finalRisk = 'UNRESOLVED';
          }

          const entityResult: ExtractedEntity = {
            id: `ent-${sceneNumber}-${eIdx + 1}`,
            name: rawEnt.name,
            category: rawEnt.category,
            sceneNumber,
            sceneSlug: rawScene.slugline,
            sceneSnippet: rawEnt.snippet,
            isPrecleared: false,
            resolved,
            riskLevel: finalRisk,
            confidence: latestCritic?.confidence || 0.60,
            rightsHolder: latestResearch?.rightsHolder || 'Undetermined / Private Entity',
            clearanceTypeNeeded: latestResearch?.clearanceTypeNeeded || 'Legal Clearance Review Required',
            summaryFinding: resolved
              ? latestResearch?.researcherSummary || `Triage complete for ${rawEnt.name}.`
              : `UNRESOLVED / NEEDS REVIEW: Two research rounds could not establish confident legal clearance standing (${latestCritic?.critique || 'insufficient recent corroborated sources'}). Production counsel manual review required.`,
            legalConsiderations: latestResearch?.legalConsiderations || ['Consult production clearance attorney.'],
            actionItems: latestResearch?.actionItems || ['Review scene context with legal team prior to shooting.'],
            rounds,
            cached: false
          };

          // Cache only resolved items
          if (resolved) {
            researchCache.set(rawEnt.name, rawEnt.category, rawEnt.snippet, entityResult);
          }

          scene.entities.push(entityResult);

          onProgress?.({
            type: 'entity_completed',
            sceneIndex: sIdx,
            entityIndex: eIdx,
            entityName: rawEnt.name,
            message: `Finished "${rawEnt.name}" -> ${finalRisk} (Confidence: ${Math.round(entityResult.confidence * 100)}%)`
          });
        } catch (entErr: any) {
          // Critical Lesson #5: Isolated entity error handling
          console.error(`Failed researching entity ${rawEnt.name}:`, entErr);
          const errorEntity: ExtractedEntity = {
            id: `ent-${sceneNumber}-${eIdx + 1}`,
            name: rawEnt.name,
            category: rawEnt.category,
            sceneNumber,
            sceneSlug: rawScene.slugline,
            sceneSnippet: rawEnt.snippet,
            isPrecleared: false,
            resolved: false,
            riskLevel: 'ERROR',
            confidence: 0.0,
            rightsHolder: 'Error during lookup',
            clearanceTypeNeeded: 'Manual Legal Review',
            summaryFinding: 'An error occurred during automated live research. Flagged for manual review by clearance supervisor.',
            legalConsiderations: ['Automated network query was interrupted.'],
            actionItems: ['Perform manual legal database search.'],
            rounds: [],
            error: 'Automated research inquiry could not be completed.'
          };
          scene.entities.push(errorEntity);
        }
      }

      scene.status = 'completed';
      onProgress?.({
        type: 'scene_completed',
        sceneIndex: sIdx,
        message: `Scene ${sceneNumber} completed (${scene.entities.length} entities analyzed).`
      });
    } catch (sceneErr: any) {
      console.error(`Scene ${sceneNumber} failed:`, sceneErr);
      scene.status = 'error';
      scene.error = 'Failed to extract or process scene entities.';
    }

    resultScenes.push(scene);
  }

  // Calculate totals
  let totalEntities = 0;
  let preclearedCount = 0;
  let lowRiskCount = 0;
  let mediumRiskCount = 0;
  let highRiskCount = 0;
  let unresolvedCount = 0;
  let errorCount = 0;

  for (const scn of resultScenes) {
    for (const ent of scn.entities) {
      totalEntities++;
      if (ent.riskLevel === 'CLEARED') preclearedCount++;
      else if (ent.riskLevel === 'LOW') lowRiskCount++;
      else if (ent.riskLevel === 'MEDIUM') mediumRiskCount++;
      else if (ent.riskLevel === 'HIGH') highRiskCount++;
      else if (ent.riskLevel === 'UNRESOLVED') unresolvedCount++;
      else if (ent.riskLevel === 'ERROR') errorCount++;
    }
  }

  const resolvedCount = preclearedCount + lowRiskCount + mediumRiskCount + highRiskCount;
  const resolvedRate = totalEntities > 0 ? Math.round((resolvedCount / totalEntities) * 1000) / 10 : 100;

  const finalResult: AnalysisResult = {
    id: `dossier-cc-${Date.now()}`,
    timestamp: new Date().toISOString(),
    referenceDate: todayIsoDate,
    scriptTitle,
    rawScript: scriptText,
    scenes: resultScenes,
    totalEntities,
    preclearedCount,
    lowRiskCount,
    mediumRiskCount,
    highRiskCount,
    unresolvedCount,
    errorCount,
    resolvedRate,
    costGuardrailsTriggered
  };

  onProgress?.({
    type: 'complete',
    message: `Clearance Compass triage completed: ${totalEntities} entities assessed across ${resultScenes.length} scenes.`,
    data: finalResult
  });

  return finalResult;
}
