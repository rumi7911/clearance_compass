import React from 'react';
import { Compass, BookOpenCheck, FileText, Sun, Moon, ShieldCheck, Download, Sparkles, FolderArchive } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
  onOpenRegistry: () => void;
  onOpenExport: () => void;
  onLoadSample: () => void;
  onToggleScriptInput: () => void;
  showScriptInput: boolean;
  preclearedCount: number;
  referenceDate: string;
  isAnalyzing: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  setDarkMode,
  onOpenRegistry,
  onOpenExport,
  onLoadSample,
  onToggleScriptInput,
  showScriptInput,
  preclearedCount,
  referenceDate,
  isAnalyzing
}) => {
  return (
    <header className="border-b border-[#EEEEEE] dark:border-[#202329] bg-white dark:bg-[#121417] sticky top-0 z-40">
      {/* Top Legal Docket Bar */}
      <div className="bg-[#FAFAFA] dark:bg-[#0D0F12] border-b border-[#EEEEEE] dark:border-[#1E2127] px-4 sm:px-8 py-1.5 text-xs text-[#717171] dark:text-[#8E95A2] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3 font-mono">
          <span className="font-semibold text-[#111111] dark:text-[#E5E7EB] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#3B82F6] animate-pulse"></span>
            MATTER: CC-2026-0827-SCR
          </span>
          <span className="hidden sm:inline text-[#D1D5DB] dark:text-[#374151]">|</span>
          <span className="hidden sm:inline bg-[#F3F4F6] dark:bg-[#1A1D24] text-[#4B5563] dark:text-[#CBD5E1] px-2 py-0.5 rounded text-[11px]">
            TEMPORAL GROUNDING: <strong className="text-[#111111] dark:text-[#FFFFFF]">{referenceDate}</strong> (18mo window)
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] text-[#4B5563] dark:text-[#9CA3AF] font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span className="hidden md:inline">Research & Triage Aid — </span>Human Legal Sign-off Required
          </span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Brand & Identity */}
        <div className="flex items-center gap-3.5">
          <div className="w-9 h-9 rounded bg-[#111111] dark:bg-[#FFFFFF] text-white dark:text-[#111111] flex items-center justify-center font-bold">
            <Compass className="w-5 h-5 text-white dark:text-[#111111]" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-lg sm:text-xl font-bold tracking-tight text-[#111111] dark:text-[#FFFFFF]">
                Clearance Compass
              </h1>
              <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[11px] uppercase font-mono tracking-wider font-semibold bg-[#EFF6FF] text-[#2563EB] dark:bg-[#1E293B] dark:text-[#60A5FA]">
                Legal Triage Agent
              </span>
            </div>
            <p className="text-xs text-[#717171] dark:text-[#9CA3AF] hidden sm:block">
              Multi-Round Screenplay IP, Trademark, Music & Archival Rights Verification
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Quick Verified Sample Load */}
          <button
            id="btn-verified-sample"
            onClick={onLoadSample}
            disabled={isAnalyzing}
            className="px-3.5 py-2 rounded text-xs sm:text-[13px] font-medium bg-[#FAFAFA] dark:bg-[#181B20] text-[#111111] dark:text-[#E5E7EB] hover:bg-[#F3F4F6] dark:hover:bg-[#22262E] border border-[#E5E7EB] dark:border-[#2D323C] transition-colors flex items-center gap-1.5 disabled:opacity-50"
            title="Instantly load pre-verified multi-round analysis with full sources, critics, and audits"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span className="hidden md:inline">Verified Sample</span>
            <span className="md:hidden">Sample</span>
          </button>

          {/* Toggle Script Box */}
          <button
            id="btn-toggle-script"
            onClick={onToggleScriptInput}
            className={`px-3.5 py-2 rounded text-xs sm:text-[13px] font-medium transition-colors flex items-center gap-1.5 border ${
              showScriptInput
                ? 'bg-[#111111] text-white border-[#111111] dark:bg-[#FFFFFF] dark:text-[#111111] dark:border-white'
                : 'bg-white dark:bg-[#181B20] text-[#111111] dark:text-[#E5E7EB] hover:bg-[#F9FAFB] dark:hover:bg-[#22262E] border-[#E5E7EB] dark:border-[#2D323C]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Screenplay Input</span>
            <span className="sm:hidden">Script</span>
          </button>

          {/* Precleared Registry Modal Trigger */}
          <button
            id="btn-open-registry"
            onClick={onOpenRegistry}
            className="px-3.5 py-2 rounded text-xs sm:text-[13px] font-medium bg-white dark:bg-[#181B20] text-[#111111] dark:text-[#E5E7EB] hover:bg-[#F9FAFB] dark:hover:bg-[#22262E] border border-[#E5E7EB] dark:border-[#2D323C] transition-colors flex items-center gap-1.5 relative"
            title="View internal precleared licenses (e.g. Eye of the Tiger, NASA)"
          >
            <BookOpenCheck className="w-3.5 h-3.5 text-[#059669] dark:text-[#34D399]" />
            <span className="hidden lg:inline">Precleared Licenses</span>
            <span className="lg:hidden">Licenses</span>
            {preclearedCount > 0 && (
              <span className="bg-[#059669] text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                {preclearedCount}
              </span>
            )}
          </button>

          {/* Export Report Trigger */}
          <button
            id="btn-open-export"
            onClick={onOpenExport}
            className="p-2 sm:px-3.5 sm:py-2 rounded text-xs sm:text-[13px] font-medium bg-white dark:bg-[#181B20] text-[#111111] dark:text-[#E5E7EB] hover:bg-[#F9FAFB] dark:hover:bg-[#22262E] border border-[#E5E7EB] dark:border-[#2D323C] transition-colors flex items-center gap-1.5"
            title="Export full legal clearance dossier report"
          >
            <Download className="w-3.5 h-3.5 text-[#4B5563] dark:text-[#9CA3AF]" />
            <span className="hidden md:inline">Export Dossier</span>
          </button>

          {/* Dark Mode Switcher */}
          <button
            id="btn-toggle-theme"
            onClick={() => setDarkMode(prev => !prev)}
            className="p-2 rounded bg-white dark:bg-[#181B20] text-[#4B5563] dark:text-[#D1D5DB] hover:bg-[#F9FAFB] dark:hover:bg-[#22262E] border border-[#E5E7EB] dark:border-[#2D323C] transition-colors"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-[#FBBF24]" /> : <Moon className="w-4 h-4 text-[#4B5563]" />}
          </button>
        </div>
      </div>
    </header>
  );
};
