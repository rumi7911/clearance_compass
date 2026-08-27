import React, { useState } from 'react';
import { ExtractedEntity } from '../types';
import { RiskStamp } from './RiskStamp';
import { getCategoryIcon, getCategoryLabel } from './SceneCard';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Calendar,
  Layers,
  FileCheck,
  AlertTriangle,
  Clock,
  Sparkles,
  Award,
  BookOpenCheck,
  HelpCircle
} from 'lucide-react';

interface EntityDetailModalProps {
  entity: ExtractedEntity | null;
  onClose: () => void;
  onUpdateSignOff?: (entityId: string, status: 'pending' | 'approved' | 'flagged' | 'waived', notes?: string) => void;
  referenceDate: string;
}

export const EntityDetailModal: React.FC<EntityDetailModalProps> = ({
  entity,
  onClose,
  onUpdateSignOff,
  referenceDate
}) => {
  if (!entity) return null;

  const [activeRoundTab, setActiveRoundTab] = useState<number>(1);
  const [signOffStatus, setSignOffStatus] = useState<'pending' | 'approved' | 'flagged' | 'waived'>(
    entity.signOffStatus || 'pending'
  );
  const [supervisorNotes, setSupervisorNotes] = useState<string>(entity.signOffNotes || '');
  const [checkedActions, setCheckedActions] = useState<Record<number, boolean>>({});

  const CatIcon = getCategoryIcon(entity.category);
  const isPrecleared = entity.isPrecleared || entity.riskLevel === 'CLEARED';

  const handleSaveSignOff = () => {
    onUpdateSignOff?.(entity.id, signOffStatus, supervisorNotes);
    onClose();
  };

  const toggleAction = (idx: number) => {
    setCheckedActions(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div
        id="modal-entity-dossier"
        className="bg-white dark:bg-[#141619] border border-[#EEEEEE] dark:border-[#22252C] rounded-xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden text-[#111111] dark:text-[#E5E7EB]"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Top Bar */}
        <div className="bg-[#FAFAFA] dark:bg-[#101216] border-b border-[#EEEEEE] dark:border-[#202329] px-6 py-4 flex items-center justify-between gap-4 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-[#111111] dark:bg-[#FFFFFF] text-white dark:text-[#111111] flex items-center justify-center">
              <CatIcon className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#717171] dark:text-[#9CA3AF]">
                <span>SCENE {entity.sceneNumber}: {entity.sceneSlug}</span>
                <span>•</span>
                <span>{getCategoryLabel(entity.category)}</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#111111] dark:text-[#FFFFFF] tracking-tight">
                {entity.name}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <RiskStamp level={entity.riskLevel} isPrecleared={isPrecleared} size="lg" />
            <button
              onClick={onClose}
              className="p-1.5 rounded text-[#717171] dark:text-[#9CA3AF] hover:bg-[#F3F4F6] dark:hover:bg-[#1F232B] transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {/* Precleared License Banner if applicable */}
          {isPrecleared && entity.preclearedLicense && (
            <div className="bg-[#ECFDF5] dark:bg-[#064E3B]/20 border border-[#A7F3D0] dark:border-[#065F46] rounded-lg p-4 flex items-start gap-3">
              <BookOpenCheck className="w-5 h-5 text-[#059669] dark:text-[#34D399] shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-sm text-[#065F46] dark:text-[#34D399]">
                    Internal Precleared License Matched
                  </span>
                  <span className="font-mono bg-[#D1FAE5] dark:bg-[#065F46] text-[#065F46] dark:text-[#A7F3D0] px-2 py-0.5 rounded font-semibold text-[11px]">
                    REF: {entity.preclearedLicense.licenseRef}
                  </span>
                </div>
                <p className="text-[#047857] dark:text-[#A7F3D0] leading-relaxed">
                  {entity.preclearedLicense.note}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 font-mono text-[11px] text-[#065F46] dark:text-[#A7F3D0]">
                  <div>Holder: <strong>{entity.preclearedLicense.holder}</strong></div>
                  <div>Agreement: <strong>{entity.preclearedLicense.agreementType}</strong></div>
                  <div>Signed Date: <strong>{entity.preclearedLicense.signedDate}</strong></div>
                </div>
              </div>
            </div>
          )}

          {/* Script Context & Triage Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 space-y-3">
              <div className="bg-[#FAFAFA] dark:bg-[#101216] border border-[#EEEEEE] dark:border-[#22252C] rounded-lg p-4">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#717171] dark:text-[#9CA3AF] block mb-1">
                  Screenplay Context Excerpt
                </span>
                <p className="font-mono text-xs text-[#333333] dark:text-[#CBD5E1] italic">
                  "{entity.sceneSnippet}"
                </p>
              </div>

              <div className="bg-white dark:bg-[#141619] border border-[#EEEEEE] dark:border-[#22252C] rounded-lg p-4 space-y-1.5">
                <h4 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#717171] dark:text-[#9CA3AF]">
                  Legal Finding & Risk Rationale
                </h4>
                <p className="text-xs sm:text-sm text-[#333333] dark:text-[#E2E8F0] leading-relaxed">
                  {entity.summaryFinding}
                </p>
              </div>
            </div>

            {/* Quick Specs Column */}
            <div className="space-y-3">
              <div className="bg-[#FAFAFA] dark:bg-[#101216] border border-[#EEEEEE] dark:border-[#22252C] rounded-lg p-4 space-y-2.5 text-xs font-mono">
                <div>
                  <span className="text-[#717171] dark:text-[#8E95A2] text-[10px] uppercase block">Rights Holder:</span>
                  <strong className="text-[#111111] dark:text-[#FFFFFF]">{entity.rightsHolder}</strong>
                </div>
                <div>
                  <span className="text-[#717171] dark:text-[#8E95A2] text-[10px] uppercase block">Clearance Category:</span>
                  <strong className="text-[#111111] dark:text-[#FFFFFF]">{entity.clearanceTypeNeeded}</strong>
                </div>
                <div>
                  <span className="text-[#717171] dark:text-[#8E95A2] text-[10px] uppercase block">Critic Confidence:</span>
                  <strong className="text-[#111111] dark:text-[#FFFFFF]">{Math.round(entity.confidence * 100)}%</strong>
                  <span className="text-[10px] text-[#717171] dark:text-[#8E95A2] block">
                    {entity.resolved ? '(Confident ≥ 0.70)' : '(Exhausted < 0.70)'}
                  </span>
                </div>
                <div>
                  <span className="text-[#717171] dark:text-[#8E95A2] text-[10px] uppercase block">Temporal Grounding:</span>
                  <strong className="text-[#111111] dark:text-[#FFFFFF]">{referenceDate}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Statutory Considerations & Legal Precedents */}
          {entity.legalConsiderations.length > 0 && (
            <div className="bg-white dark:bg-[#141619] border border-[#EEEEEE] dark:border-[#22252C] rounded-lg p-4">
              <h4 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#717171] dark:text-[#9CA3AF] mb-2 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#3B82F6]" />
                Statutory Grounding & Precedents
              </h4>
              <ul className="space-y-1.5 text-xs text-[#333333] dark:text-[#D1D5DB]">
                {entity.legalConsiderations.map((consideration, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#3B82F6] font-bold mt-0.5">•</span>
                    <span>{consideration}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Action Items for Production Crew */}
          {entity.actionItems.length > 0 && (
            <div className="bg-[#FAFAFA] dark:bg-[#101216] border border-[#EEEEEE] dark:border-[#22252C] rounded-lg p-4">
              <h4 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#717171] dark:text-[#9CA3AF] mb-2 flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-[#059669] dark:text-[#34D399]" />
                Production Clearance Checklist & Action Items
              </h4>
              <div className="space-y-1.5">
                {entity.actionItems.map((item, idx) => (
                  <label
                    key={idx}
                    className="flex items-start gap-2.5 text-xs text-[#333333] dark:text-[#E2E8F0] cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 p-1.5 rounded transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checkedActions[idx])}
                      onChange={() => toggleAction(idx)}
                      className="mt-0.5 rounded border-[#D1D5DB] text-[#111111] focus:ring-[#111111]"
                    />
                    <span className={checkedActions[idx] ? 'line-through text-[#9CA3AF]' : ''}>
                      {item}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Multi-Round Researcher ↔ Critic Audit Trail */}
          {entity.rounds.length > 0 && (
            <div className="bg-white dark:bg-[#141619] border border-[#EEEEEE] dark:border-[#22252C] rounded-lg p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEEEEE] dark:border-[#22252C] pb-3 mb-4">
                <div>
                  <h4 className="text-sm font-semibold text-[#111111] dark:text-[#FFFFFF] flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#8B5CF6]" />
                    Researcher ↔ Critic Multi-Round Audit Trail
                  </h4>
                  <p className="text-[11px] text-[#717171] dark:text-[#9CA3AF]">
                    Independent researcher search vectors validated against skeptical critic evaluation
                  </p>
                </div>

                {/* Round Switcher Tabs */}
                {entity.rounds.length > 1 && (
                  <div className="flex items-center gap-1 bg-[#F3F4F6] dark:bg-[#1C1F26] p-1 rounded border border-[#E5E7EB] dark:border-[#2D323C] text-xs font-mono">
                    {entity.rounds.map((r) => (
                      <button
                        key={r.round}
                        onClick={() => setActiveRoundTab(r.round)}
                        className={`px-3 py-1 rounded font-medium transition-colors ${
                          activeRoundTab === r.round
                            ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111]'
                            : 'text-[#555555] dark:text-[#9CA3AF] hover:text-[#111111]'
                        }`}
                      >
                        Round {r.round} {r.round === 1 && !r.criticReview.acceptedAsConfident && '(Retry Requested)'}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Active Round Content */}
              {entity.rounds
                .filter((r) => r.round === activeRoundTab || entity.rounds.length === 1)
                .map((round) => (
                  <div key={round.round} className="space-y-4">
                    {/* Researcher Section */}
                    <div className="bg-[#FAFAFA] dark:bg-[#101216] border border-[#EEEEEE] dark:border-[#22252C] rounded-lg p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#717171] dark:text-[#9CA3AF]">
                        <span className="font-semibold text-[#111111] dark:text-[#FFFFFF] uppercase tracking-wider">
                          Researcher Step (Round {round.round})
                        </span>
                        <span>Query Angle: "{round.searchAngle}"</span>
                      </div>

                      <div className="bg-white dark:bg-[#16181D] p-2.5 rounded border border-[#EEEEEE] dark:border-[#22252C] font-mono text-xs text-[#333333] dark:text-[#CBD5E1]">
                        <span className="text-[#717171] dark:text-[#9CA3AF] block text-[10px] uppercase">Executed Search Vector:</span>
                        <code>{round.query}</code>
                      </div>

                      <p className="text-xs text-[#444444] dark:text-[#D1D5DB] leading-relaxed">
                        {round.researcherSummary}
                      </p>

                      {/* Sources Grid */}
                      <div className="space-y-2 pt-2 border-t border-[#EEEEEE] dark:border-[#22252C]">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#717171] dark:text-[#9CA3AF] block">
                          Retrieved Corroborating Sources ({round.sources.length}):
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {round.sources.map((source, sIdx) => {
                            return (
                              <a
                                key={sIdx}
                                href={source.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 rounded bg-white dark:bg-[#16181D] border border-[#EEEEEE] dark:border-[#22252C] hover:border-[#111111] dark:hover:border-white transition-colors block group text-xs"
                              >
                                <div className="flex items-start justify-between gap-1 mb-1">
                                  <span className="font-semibold text-[#111111] dark:text-[#FFFFFF] group-hover:text-[#3B82F6] truncate">
                                    {source.title}
                                  </span>
                                  <ExternalLink className="w-3 h-3 text-[#9CA3AF] shrink-0" />
                                </div>
                                <div className="flex items-center justify-between text-[11px] font-mono text-[#717171] dark:text-[#9CA3AF] mb-1">
                                  <span>{source.publisher}</span>
                                  <span
                                    className={`px-1.5 py-0.2 rounded text-[10px] font-medium ${
                                      source.isWithin18Months
                                        ? 'bg-[#ECFDF5] text-[#059669] dark:bg-[#064E3B]/40 dark:text-[#34D399]'
                                        : 'bg-[#FFFBEB] text-[#D97706] dark:bg-[#78350F]/40 dark:text-[#FBBF24]'
                                    }`}
                                  >
                                    {source.publicationDate || 'undetermined'}
                                  </span>
                                </div>
                                <p className="text-[11px] text-[#555555] dark:text-[#9CA3AF] line-clamp-2 italic">
                                  "{source.snippet}"
                                </p>
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Critic Review Section */}
                    <div className="bg-[#FAF5FF] dark:bg-[#1F1726] border border-[#E9D5FF] dark:border-[#3B2052] rounded-lg p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-mono font-semibold text-[#7C3AED] dark:text-[#C4B5FD] uppercase tracking-wider flex items-center gap-1.5">
                          <Award className="w-4 h-4" />
                          Skeptical Critic Evaluation (Round {round.round})
                        </span>
                        <div className="flex items-center gap-2 font-mono text-xs">
                          <span className="text-[#555555] dark:text-[#9CA3AF]">Confidence Score:</span>
                          <strong
                            className={`px-2 py-0.5 rounded text-xs ${
                              round.criticReview.acceptedAsConfident
                                ? 'bg-[#D1FAE5] dark:bg-[#065F46] text-[#065F46] dark:text-[#A7F3D0]'
                                : 'bg-[#FEF3C7] dark:bg-[#78350F] text-[#92400E] dark:text-[#FDE68A]'
                            }`}
                          >
                            {Math.round(round.criticReview.confidence * 100)}%
                          </strong>
                        </div>
                      </div>

                      {/* Rule Checks Pill Row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                        <div
                          className={`p-2 rounded border flex items-center gap-2 ${
                            round.criticReview.hasTwoIndependentSources
                              ? 'bg-[#ECFDF5] dark:bg-[#064E3B]/40 border-[#A7F3D0] dark:border-[#065F46] text-[#065F46] dark:text-[#34D399]'
                              : 'bg-[#FEF2F2] dark:bg-[#7F1D1D]/40 border-[#FECACA] dark:border-[#991B1B] text-[#991B1B] dark:text-[#F87171]'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span>Condition (a): 2+ Independent Sources</span>
                        </div>

                        <div
                          className={`p-2 rounded border flex items-center gap-2 ${
                            round.criticReview.hasConfirmedDateWithin18Months
                              ? 'bg-[#ECFDF5] dark:bg-[#064E3B]/40 border-[#A7F3D0] dark:border-[#065F46] text-[#065F46] dark:text-[#34D399]'
                              : 'bg-[#FEF2F2] dark:bg-[#7F1D1D]/40 border-[#FECACA] dark:border-[#991B1B] text-[#991B1B] dark:text-[#F87171]'
                          }`}
                        >
                          <Clock className="w-3.5 h-3.5 shrink-0" />
                          <span>Condition (b): Confirmed ≤ 18mo vs {referenceDate}</span>
                        </div>
                      </div>

                      <p className="text-xs text-[#444444] dark:text-[#E2D6EB] leading-relaxed">
                        {round.criticReview.critique}
                      </p>

                      {round.criticReview.proposedReformulation && (
                        <div className="bg-white dark:bg-[#16181D] p-2.5 rounded border border-[#E9D5FF] dark:border-[#4C1D95] text-xs font-mono">
                          <span className="text-[#7C3AED] dark:text-[#C4B5FD] font-semibold block text-[10px] uppercase">
                            Critic-Proposed Retry Vector:
                          </span>
                          <code className="text-[#5B21B6] dark:text-[#DDD6FE]">
                            {round.criticReview.proposedReformulation}
                          </code>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          )}

          {/* Production Supervisor Sign-Off Form */}
          <div className="bg-[#FAFAFA] dark:bg-[#101216] border border-[#EEEEEE] dark:border-[#22252C] rounded-lg p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold text-[#111111] dark:text-[#FFFFFF] flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-[#3B82F6]" />
                Human Clearance Supervisor Sign-Off
              </h4>
              <span className="text-[11px] font-mono text-[#717171] dark:text-[#9CA3AF]">
                Formal production legal status
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
              {(['approved', 'flagged', 'waived', 'pending'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setSignOffStatus(status)}
                  className={`p-2 rounded border text-center uppercase tracking-wider font-semibold transition-all ${
                    signOffStatus === status
                      ? status === 'approved'
                        ? 'bg-[#059669] text-white border-[#059669]'
                        : status === 'flagged'
                        ? 'bg-[#D97706] text-white border-[#D97706]'
                        : status === 'waived'
                        ? 'bg-[#2563EB] text-white border-[#2563EB]'
                        : 'bg-[#374151] text-white border-[#374151]'
                      : 'bg-white dark:bg-[#16181D] text-[#555555] dark:text-[#9CA3AF] border-[#E5E7EB] dark:border-[#2D323C]'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            <div>
              <label className="block text-[11px] font-mono text-[#717171] dark:text-[#9CA3AF] mb-1.5">
                Legal Clearance Notes / Caveats:
              </label>
              <textarea
                value={supervisorNotes}
                onChange={(e) => setSupervisorNotes(e.target.value)}
                rows={2}
                placeholder="e.g., Producer approved sync quote from UMPG; ensure on-set prop can is authentic retail stock."
                className="w-full p-3 text-xs bg-white dark:bg-[#16181D] border border-[#E5E7EB] dark:border-[#2D323C] rounded text-[#111111] dark:text-[#E5E7EB] focus:outline-none focus:border-[#111111] dark:focus:border-white transition-colors"
              />
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium bg-white dark:bg-[#1C1F26] text-[#4B5563] dark:text-[#D1D5DB] rounded border border-[#E5E7EB] dark:border-[#2D323C] hover:bg-[#F3F4F6]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveSignOff}
                className="px-5 py-2 text-xs font-medium bg-[#111111] text-white hover:bg-[#222222] dark:bg-white dark:text-[#111111] dark:hover:bg-[#F3F4F6] rounded font-mono transition-colors"
              >
                Save Sign-Off Status
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
