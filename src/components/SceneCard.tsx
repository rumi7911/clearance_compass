import React, { useState } from 'react';
import { Scene, ExtractedEntity, EntityCategory, RiskLevel } from '../types';
import { RiskStamp } from './RiskStamp';
import {
  Film,
  Music,
  User,
  MapPin,
  Camera,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  ShieldCheck,
  CheckCheck,
  Building,
  Flag,
  CheckCircle,
  HelpCircle,
  FileBadge
} from 'lucide-react';

interface SceneCardProps {
  scene: Scene;
  onSelectEntity: (entity: ExtractedEntity) => void;
  onUpdateSignOff?: (entityId: string, status: 'pending' | 'approved' | 'flagged' | 'waived', notes?: string) => void;
  filterRisk?: string;
  searchQuery?: string;
  categoryFilter?: string;
}

export function getCategoryIcon(cat: EntityCategory) {
  switch (cat) {
    case 'brand_trademark':
      return Building;
    case 'public_figure':
      return User;
    case 'song_composition':
      return Music;
    case 'archival_footage_photo':
      return Camera;
    case 'named_location':
      return MapPin;
    case 'artwork_literary':
      return BookOpen;
    default:
      return Film;
  }
}

export function getCategoryLabel(cat: EntityCategory) {
  switch (cat) {
    case 'brand_trademark':
      return 'Brand / Trademark';
    case 'public_figure':
      return 'Public Figure';
    case 'song_composition':
      return 'Music / Song';
    case 'archival_footage_photo':
      return 'Archival Footage';
    case 'named_location':
      return 'Location Landmark';
    case 'artwork_literary':
      return 'Artwork / Literary';
    default:
      return 'Entity';
  }
}

export const SceneCard: React.FC<SceneCardProps> = ({
  scene,
  onSelectEntity,
  onUpdateSignOff,
  filterRisk = 'all',
  searchQuery = '',
  categoryFilter = 'all'
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [showFullScript, setShowFullScript] = useState<boolean>(false);

  // Filter entities
  const filteredEntities = scene.entities.filter(ent => {
    if (filterRisk !== 'all') {
      if (filterRisk === 'CLEARED' && ent.riskLevel !== 'CLEARED') return false;
      if (filterRisk === 'LOW' && ent.riskLevel !== 'LOW') return false;
      if (filterRisk === 'MEDIUM' && ent.riskLevel !== 'MEDIUM') return false;
      if (filterRisk === 'HIGH' && ent.riskLevel !== 'HIGH') return false;
      if (filterRisk === 'UNRESOLVED' && ent.riskLevel !== 'UNRESOLVED') return false;
    }
    if (categoryFilter !== 'all' && ent.category !== categoryFilter) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchName = ent.name.toLowerCase().includes(q);
      const matchHolder = ent.rightsHolder.toLowerCase().includes(q);
      const matchSummary = ent.summaryFinding.toLowerCase().includes(q);
      const matchSnippet = ent.sceneSnippet.toLowerCase().includes(q);
      if (!matchName && !matchHolder && !matchSummary && !matchSnippet) return false;
    }
    return true;
  });

  if (filteredEntities.length === 0 && (filterRisk !== 'all' || searchQuery || categoryFilter !== 'all')) {
    return null;
  }

  return (
    <div
      id={`scene-card-${scene.sceneNumber}`}
      className="bg-white dark:bg-[#141619] border border-[#EEEEEE] dark:border-[#22252C] rounded-lg overflow-hidden mb-6 transition-all"
    >
      {/* Scene Header */}
      <div className="bg-[#FAFAFA] dark:bg-[#111317] border-b border-[#EEEEEE] dark:border-[#202329] px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="w-6 h-6 rounded bg-[#111111] dark:bg-[#FFFFFF] text-white dark:text-[#111111] font-mono font-bold text-xs flex items-center justify-center">
            {scene.sceneNumber}
          </span>
          <div>
            <h3 className="text-sm sm:text-base font-semibold text-[#111111] dark:text-[#FFFFFF] tracking-tight">
              {scene.slugline}
            </h3>
            <span className="text-xs text-[#717171] dark:text-[#9CA3AF]">
              {scene.entities.length} rights {scene.entities.length === 1 ? 'mention' : 'mentions'} detected
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFullScript(prev => !prev)}
            className="text-xs px-2.5 py-1.5 rounded bg-white dark:bg-[#1C1F26] text-[#4B5563] dark:text-[#D1D5DB] hover:bg-[#F3F4F6] dark:hover:bg-[#252A34] border border-[#E5E7EB] dark:border-[#2D323C] transition-colors font-medium"
          >
            {showFullScript ? 'Hide Script Excerpt' : 'View Script Excerpt'}
          </button>
          <button
            onClick={() => setIsExpanded(prev => !prev)}
            className="p-1.5 rounded text-[#717171] dark:text-[#9CA3AF] hover:bg-[#F3F4F6] dark:hover:bg-[#1F242F]"
            aria-label="Toggle scene expansion"
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Script Excerpt Drawer */}
      {showFullScript && (
        <div className="bg-[#FAFAFA] dark:bg-[#0E1013] p-4 sm:p-5 border-b border-[#EEEEEE] dark:border-[#202329] font-mono text-xs text-[#333333] dark:text-[#D1D5DB] leading-relaxed whitespace-pre-wrap">
          {scene.rawText}
        </div>
      )}

      {/* Entities List */}
      {isExpanded && (
        <div className="p-4 sm:p-6 space-y-4">
          {filteredEntities.map((entity) => {
            const CatIcon = getCategoryIcon(entity.category);
            const isUnresolved = entity.riskLevel === 'UNRESOLVED';
            const isPrecleared = entity.isPrecleared || entity.riskLevel === 'CLEARED';

            return (
              <div
                key={entity.id}
                id={`entity-row-${entity.id}`}
                className="bg-white dark:bg-[#16181D] border border-[#EEEEEE] dark:border-[#242730] rounded-lg p-4 sm:p-5 transition-all hover:border-[#CCCCCC] dark:hover:border-[#383E4C] relative"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 mb-3">
                  {/* Entity Identity & Category */}
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono font-medium px-2 py-0.5 rounded bg-[#F3F4F6] dark:bg-[#1F232B] text-[#4B5563] dark:text-[#CBD5E1]">
                        <CatIcon className="w-3 h-3 text-[#3B82F6]" />
                        {getCategoryLabel(entity.category)}
                      </span>

                      {isPrecleared && entity.preclearedLicense && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-[#ECFDF5] dark:bg-[#064E3B]/40 text-[#059669] dark:text-[#34D399]">
                          <FileBadge className="w-3 h-3" />
                          LIC: {entity.preclearedLicense.licenseRef}
                        </span>
                      )}

                      {entity.rounds.length > 1 && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F5F3FF] dark:bg-[#2E1065]/40 text-[#7C3AED] dark:text-[#C4B5FD]">
                          2-Round Loop
                        </span>
                      )}

                      <span className="text-xs font-mono text-[#717171] dark:text-[#9CA3AF]">
                        Confidence: <strong className="text-[#111111] dark:text-white">{Math.round(entity.confidence * 100)}%</strong>
                      </span>
                    </div>

                    <h4 className="text-base sm:text-lg font-bold text-[#111111] dark:text-[#FFFFFF] tracking-tight">
                      {entity.name}
                    </h4>
                  </div>

                  {/* Stamp Badge */}
                  <div className="flex items-center gap-3 self-start">
                    <RiskStamp
                      level={entity.riskLevel}
                      isPrecleared={isPrecleared}
                      size="md"
                    />
                  </div>
                </div>

                {/* Script Context Quote */}
                <div className="bg-[#FAFAFA] dark:bg-[#111317] border-l-2 border-[#3B82F6] px-3 py-2 rounded-r text-xs text-[#555555] dark:text-[#9CA3AF] italic mb-3 font-mono">
                  "{entity.sceneSnippet}"
                </div>

                {/* Rights Holder & Clearance Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs mb-3 font-mono text-[#444444] dark:text-[#CBD5E1]">
                  <div className="bg-[#FAFAFA] dark:bg-[#111317] p-2.5 rounded border border-[#EEEEEE] dark:border-[#22252C]">
                    <span className="text-[#717171] dark:text-[#8E95A2] block text-[10px] uppercase tracking-wider mb-0.5">Rights Holder / Estate:</span>
                    <strong className="text-[#111111] dark:text-[#FFFFFF] truncate block">{entity.rightsHolder}</strong>
                  </div>
                  <div className="bg-[#FAFAFA] dark:bg-[#111317] p-2.5 rounded border border-[#EEEEEE] dark:border-[#22252C]">
                    <span className="text-[#717171] dark:text-[#8E95A2] block text-[10px] uppercase tracking-wider mb-0.5">Clearance Requirement:</span>
                    <strong className="text-[#111111] dark:text-[#FFFFFF] truncate block">{entity.clearanceTypeNeeded}</strong>
                  </div>
                </div>

                {/* Summary Finding */}
                <p className="text-xs sm:text-sm text-[#444444] dark:text-[#D1D5DB] leading-relaxed mb-4">
                  {entity.summaryFinding}
                </p>

                {/* Bottom Action Row: Supervisor Sign-Off & Detail Trigger */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#EEEEEE] dark:border-[#22252C]">
                  {/* Quick Supervisor Sign-Off Controls */}
                  <div className="flex items-center gap-1.5 text-xs font-mono">
                    <span className="text-[#717171] dark:text-[#8E95A2] text-[11px] mr-1 hidden sm:inline">Legal Triage:</span>
                    <button
                      onClick={() => onUpdateSignOff?.(entity.id, 'approved')}
                      className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors flex items-center gap-1 border ${
                        entity.signOffStatus === 'approved'
                          ? 'bg-[#059669] text-white border-[#059669]'
                          : 'bg-white dark:bg-[#1E232B] text-[#4B5563] dark:text-[#D1D5DB] border-[#E5E7EB] dark:border-[#2D323C] hover:bg-[#F9FAFB] dark:hover:bg-[#252A34]'
                      }`}
                      title="Mark as approved by production clearance supervisor"
                    >
                      <CheckCircle className="w-3 h-3" />
                      Approved
                    </button>
                    <button
                      onClick={() => onUpdateSignOff?.(entity.id, 'flagged')}
                      className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors flex items-center gap-1 border ${
                        entity.signOffStatus === 'flagged'
                          ? 'bg-[#D97706] text-white border-[#D97706]'
                          : 'bg-white dark:bg-[#1E232B] text-[#4B5563] dark:text-[#D1D5DB] border-[#E5E7EB] dark:border-[#2D323C] hover:bg-[#F9FAFB] dark:hover:bg-[#252A34]'
                      }`}
                      title="Flag for discussion at production meeting or legal consultation"
                    >
                      <Flag className="w-3 h-3" />
                      Flagged
                    </button>
                  </div>

                  {/* Open Dossier Detail Button */}
                  <button
                    id={`btn-view-dossier-${entity.id}`}
                    onClick={() => onSelectEntity(entity)}
                    className="px-3.5 py-1.5 rounded text-xs font-medium bg-[#111111] text-white hover:bg-[#222222] dark:bg-[#FFFFFF] dark:text-[#111111] dark:hover:bg-[#F3F4F6] transition-colors flex items-center gap-1.5 font-mono"
                  >
                    <span>Full Evidence Dossier & Audit Log</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
