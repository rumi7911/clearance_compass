export type EntityCategory =
  | 'brand_trademark'
  | 'public_figure'
  | 'song_composition'
  | 'archival_footage_photo'
  | 'named_location'
  | 'artwork_literary';

export type RiskLevel =
  | 'CLEARED'
  | 'LOW'
  | 'MEDIUM'
  | 'HIGH'
  | 'UNRESOLVED'
  | 'ERROR';

export interface PreclearedRecord {
  id: string;
  key: string;
  name: string;
  category: EntityCategory;
  aliases: string[];
  status: 'cleared';
  licenseRef: string;
  holder: string;
  agreementType: string;
  signedDate: string;
  expirationDate?: string;
  territory: string;
  media: string;
  note: string;
}

export interface SourceEvidence {
  title: string;
  url: string;
  publisher: string;
  publicationDate: string | null; // e.g. "2025-11-14" or "undetermined"
  isWithin18Months: boolean;
  snippet: string;
  relevanceScore?: number;
}

export interface CriticReview {
  confidence: number; // 0.0 to 1.0
  hasTwoIndependentSources: boolean;
  hasConfirmedDateWithin18Months: boolean;
  referenceDateUsed: string; // Server's actual date
  critique: string;
  proposedReformulation: string | null;
  acceptedAsConfident: boolean;
}

export interface ResearchRound {
  round: number; // 1 or 2
  query: string;
  searchAngle: string;
  researcherSummary: string;
  sources: SourceEvidence[];
  independentSourceCount: number;
  criticReview: CriticReview;
}

export interface ExtractedEntity {
  id: string;
  name: string;
  category: EntityCategory;
  sceneNumber: number;
  sceneSlug: string;
  sceneSnippet: string;
  isPrecleared: boolean;
  preclearedLicense?: PreclearedRecord;
  resolved: boolean;
  riskLevel: RiskLevel;
  confidence: number;
  rightsHolder: string;
  clearanceTypeNeeded: string;
  summaryFinding: string;
  legalConsiderations: string[];
  actionItems: string[];
  rounds: ResearchRound[];
  error?: string;
  cached?: boolean;
  evidenceDateAgeDays?: number;
  signOffStatus?: 'pending' | 'approved' | 'flagged' | 'waived';
  signOffNotes?: string;
}

export interface Scene {
  sceneNumber: number;
  slugline: string;
  rawText: string;
  entities: ExtractedEntity[];
  status: 'pending' | 'processing' | 'completed' | 'error';
  error?: string;
}

export interface AnalysisResult {
  id: string;
  timestamp: string;
  referenceDate: string;
  scriptTitle: string;
  rawScript: string;
  scenes: Scene[];
  totalEntities: number;
  preclearedCount: number;
  lowRiskCount: number;
  mediumRiskCount: number;
  highRiskCount: number;
  unresolvedCount: number;
  errorCount: number;
  resolvedRate: number;
  costGuardrailsTriggered?: boolean;
}

export interface AnalysisProgressEvent {
  type: 'start' | 'scene_start' | 'entity_extracted' | 'research_round' | 'critic_round' | 'entity_completed' | 'scene_completed' | 'complete' | 'error';
  sceneIndex?: number;
  entityIndex?: number;
  entityName?: string;
  round?: number;
  message: string;
  data?: any;
}
