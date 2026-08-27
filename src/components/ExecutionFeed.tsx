import React from 'react';
import { Terminal, CheckCircle, RefreshCw, AlertTriangle, ShieldCheck, Zap } from 'lucide-react';
import { AnalysisProgressEvent } from '../types';

interface ExecutionFeedProps {
  events: AnalysisProgressEvent[];
  isAnalyzing: boolean;
  currentMessage: string;
}

export const ExecutionFeed: React.FC<ExecutionFeedProps> = ({
  events,
  isAnalyzing,
  currentMessage
}) => {
  if (!isAnalyzing && events.length === 0) return null;

  return (
    <div className="bg-[#111111] text-[#E5E7EB] border border-[#222222] rounded-lg p-4 sm:p-5 mb-6 font-mono text-xs overflow-hidden">
      <div className="flex items-center justify-between gap-2 border-b border-[#222222] pb-3 mb-3">
        <div className="flex items-center gap-2 text-[#E5E7EB]">
          <Terminal className="w-3.5 h-3.5 text-[#3B82F6]" />
          <span className="font-semibold tracking-wider uppercase text-[11px]">
            Live Agent Execution Log & Triage Telemetry
          </span>
        </div>
        {isAnalyzing && (
          <div className="flex items-center gap-2 text-[#34D399] text-[11px]">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            <span>Agent Active</span>
          </div>
        )}
      </div>

      {/* Active Pulse Status */}
      {isAnalyzing && (
        <div className="mb-3 p-2.5 rounded bg-[#1A1D24] border border-[#2D323C] text-[#93C5FD] flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-400 animate-ping"></div>
          <span className="truncate">{currentMessage || 'Processing legal research pipeline...'}</span>
        </div>
      )}

      {/* Streamed Event Log List */}
      <div className="max-h-48 overflow-y-auto space-y-1.5 pr-2">
        {events.slice(-10).map((ev, idx) => {
          let icon = <Zap className="w-3 h-3 text-[#FBBF24] shrink-0" />;
          let color = 'text-[#D1D5DB]';

          if (ev.type === 'entity_completed') {
            icon = <CheckCircle className="w-3 h-3 text-[#34D399] shrink-0" />;
            color = 'text-[#34D399]';
          } else if (ev.type === 'critic_round') {
            icon = <ShieldCheck className="w-3 h-3 text-[#A78BFA] shrink-0" />;
            color = 'text-[#C4B5FD]';
          } else if (ev.type === 'error') {
            icon = <AlertTriangle className="w-3 h-3 text-[#F87171] shrink-0" />;
            color = 'text-[#FCA5A5]';
          }

          return (
            <div key={idx} className={`flex items-start gap-2 ${color} leading-relaxed text-[11px]`}>
              <span className="mt-0.5">{icon}</span>
              <span className="truncate">{ev.message}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
