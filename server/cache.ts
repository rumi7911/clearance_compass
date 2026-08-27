import { ExtractedEntity } from '../src/types';

interface CacheEntry {
  key: string;
  entity: ExtractedEntity;
  savedAt: string;
  evidenceConfirmedDate: string | null;
}

class ResearchCache {
  private cache: Map<string, CacheEntry> = new Map();

  private generateKey(name: string, category: string, sceneContext: string): string {
    const cleanName = name.toLowerCase().trim();
    const cleanCat = category.toLowerCase().trim();
    // Normalize scene context to top 100 chars
    const cleanContext = sceneContext.toLowerCase().replace(/\s+/g, ' ').trim().slice(0, 100);
    return `${cleanName}::${cleanCat}::${cleanContext}`;
  }

  public get(name: string, category: string, sceneContext: string, currentIsoDate: string): ExtractedEntity | null {
    const key = this.generateKey(name, category, sceneContext);
    const entry = this.cache.get(key);
    if (!entry) return null;

    // Check evidence age from confirmed date (must be within ~18 months / 548 days)
    if (entry.evidenceConfirmedDate) {
      const evidenceTime = new Date(entry.evidenceConfirmedDate).getTime();
      const currentTime = new Date(currentIsoDate).getTime();
      const diffDays = Math.floor((currentTime - evidenceTime) / (1000 * 60 * 60 * 24));
      if (diffDays > 548) {
        // Evidence is stale (>18 months), invalidate entry
        this.cache.delete(key);
        return null;
      }
    }

    return { ...entry.entity, cached: true };
  }

  public set(name: string, category: string, sceneContext: string, entity: ExtractedEntity): void {
    // Only cache genuinely resolved verdicts with confidence >= 0.70
    if (!entity.resolved || entity.confidence < 0.70 || entity.riskLevel === 'UNRESOLVED' || entity.riskLevel === 'ERROR') {
      return;
    }

    // Extract earliest or most recent confirmed evidence date from sources
    let mostRecentEvidenceDate: string | null = null;
    for (const round of entity.rounds || []) {
      for (const source of round.sources || []) {
        if (source.publicationDate && source.publicationDate !== 'undetermined') {
          if (!mostRecentEvidenceDate || source.publicationDate > mostRecentEvidenceDate) {
            mostRecentEvidenceDate = source.publicationDate;
          }
        }
      }
    }

    const key = this.generateKey(name, category, sceneContext);
    this.cache.set(key, {
      key,
      entity,
      savedAt: new Date().toISOString(),
      evidenceConfirmedDate: mostRecentEvidenceDate
    });
  }

  public clear(): void {
    this.cache.clear();
  }

  public size(): number {
    return this.cache.size;
  }
}

export const researchCache = new ResearchCache();
