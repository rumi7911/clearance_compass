import React from 'react';
import { AnalysisResult } from '../types';
import { CheckCheck, CheckCircle2, AlertTriangle, ShieldAlert, HelpCircle, FileStack, CalendarClock, ShieldCheck } from 'lucide-react';

interface SummaryMetricsBarProps {
  analysis: AnalysisResult | null;
  activeFilter: string;
  onSelectFilter: (filter: string) => void;
}

export const SummaryMetricsBar: React.FC<SummaryMetricsBarProps> = ({
  analysis,
  activeFilter,
  onSelectFilter
}) => {
  if (!analysis) return null;

  const total = analysis.totalEntities || 0;
  const precleared = analysis.preclearedCount || 0;
  const low = analysis.lowRiskCount || 0;
  const medium = analysis.mediumRiskCount || 0;
  const high = analysis.highRiskCount || 0;
  const unresolved = analysis.unresolvedCount || 0;

  const metrics = [
    {
      id: 'all',
      label: 'Total Rights Mentions',
      count: total,
      icon: FileStack,
      color: 'border-[#EEEEEE] dark:border-[#22252C] text-[#111111] dark:text-[#FFFFFF]',
      activeColor: 'border-[#111111] dark:border-[#FFFFFF] bg-[#FAFAFA] dark:bg-[#1A1D24]',
      badge: 'All Items'
    },
    {
      id: 'CLEARED',
      label: 'Precleared Licenses',
      count: precleared,
      icon: CheckCheck,
      color: 'border-[#EEEEEE] dark:border-[#22252C] text-[#059669] dark:text-[#34D399]',
      activeColor: 'border-[#059669] dark:border-[#34D399] bg-[#ECFDF5]/50 dark:bg-[#064E3B]/20',
      badge: 'Licensed'
    },
    {
      id: 'LOW',
      label: 'Low Risk Mentions',
      count: low,
      icon: CheckCircle2,
      color: 'border-[#EEEEEE] dark:border-[#22252C] text-[#0D9488] dark:text-[#2DD4BF]',
      activeColor: 'border-[#0D9488] dark:border-[#2DD4BF] bg-[#F0FDFA]/50 dark:bg-[#134E4A]/20',
      badge: 'Fair Use'
    },
    {
      id: 'MEDIUM',
      label: 'Medium Risk / Review',
      count: medium,
      icon: AlertTriangle,
      color: 'border-[#EEEEEE] dark:border-[#22252C] text-[#D97706] dark:text-[#FBBF24]',
      activeColor: 'border-[#D97706] dark:border-[#FBBF24] bg-[#FFFBEB]/50 dark:bg-[#78350F]/20',
      badge: 'Review'
    },
    {
      id: 'HIGH',
      label: 'High Risk / Direct Sync',
      count: high,
      icon: ShieldAlert,
      color: 'border-[#EEEEEE] dark:border-[#22252C] text-[#E11D48] dark:text-[#FB7185]',
      activeColor: 'border-[#E11D48] dark:border-[#FB7185] bg-[#FFF1F2]/50 dark:bg-[#881337]/20',
      badge: 'Blocking'
    },
    {
      id: 'UNRESOLVED',
      label: 'Unresolved / Low Conf',
      count: unresolved,
      icon: HelpCircle,
      color: 'border-[#EEEEEE] dark:border-[#22252C] text-[#64748B] dark:text-[#94A3B8]',
      activeColor: 'border-[#64748B] dark:border-[#94A3B8] bg-[#F8FAFC] dark:bg-[#1E293B]/20',
      badge: '< 0.70 Conf'
    }
  ];

  return (
    <div className="mb-6">
      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {metrics.map(m => {
          const Icon = m.icon;
          const isSelected = activeFilter === m.id;
          return (
            <button
              key={m.id}
              id={`filter-metric-${m.id.toLowerCase()}`}
              onClick={() => onSelectFilter(m.id)}
              className={`p-3.5 rounded-lg border text-left transition-all relative overflow-hidden bg-white dark:bg-[#141619] ${
                isSelected ? m.activeColor : `${m.color} hover:border-[#CCCCCC] dark:hover:border-[#383E4C]`
              }`}
            >
              <div className="flex items-center justify-between gap-1 mb-1.5">
                <span className="text-[11px] font-medium text-[#717171] dark:text-[#8E95A2] uppercase font-mono tracking-wider truncate">
                  {m.label}
                </span>
                <Icon className="w-3.5 h-3.5 shrink-0 opacity-75" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold font-mono tracking-tight text-[#111111] dark:text-[#FFFFFF]">{m.count}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#F3F4F6] dark:bg-[#1F232B] font-mono text-[#717171] dark:text-[#9CA3AF] truncate">
                  {m.badge}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Temporal & Integrity Banner */}
      <div className="mt-3 bg-[#FAFAFA] dark:bg-[#111317] border border-[#EEEEEE] dark:border-[#202329] rounded-lg px-4 py-2.5 text-xs flex flex-wrap items-center justify-between gap-3 text-[#555555] dark:text-[#9CA3AF]">
        <div className="flex items-center gap-2.5">
          <CalendarClock className="w-4 h-4 text-[#3B82F6] shrink-0" />
          <span>
            <strong>Temporal Grounding Engine:</strong> Injected anchor date <code className="font-mono bg-[#EEEEEE] dark:bg-[#1E222A] px-1.5 py-0.5 rounded text-[#111111] dark:text-[#E2E8F0]">{analysis.referenceDate}</code>. Critic requires source timestamps within 18 months (~548 days) for confident ratings.
          </span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px]">
          <span>
            Resolved Clearance Rate: <strong className="text-[#111111] dark:text-[#FFFFFF]">{analysis.resolvedRate}%</strong>
          </span>
          {analysis.costGuardrailsTriggered && (
            <span className="text-[#D97706] dark:text-[#FBBF24] font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Guardrail Caps Active
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
