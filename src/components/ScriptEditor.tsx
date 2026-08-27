import React, { useState } from 'react';
import { DEMO_SCRIPT } from '../data/seedData';
import { Play, RotateCcw, FileText, Info, ShieldAlert, Sparkles } from 'lucide-react';

interface ScriptEditorProps {
  onAnalyze: (script: string, title: string) => void;
  isAnalyzing: boolean;
  onLoadSample: () => void;
}

export const ScriptEditor: React.FC<ScriptEditorProps> = ({
  onAnalyze,
  isAnalyzing,
  onLoadSample
}) => {
  const [scriptText, setScriptText] = useState<string>(DEMO_SCRIPT);
  const [title, setTitle] = useState<string>('Roadside to Chateau (Demo Excerpt)');

  const lines = scriptText.split('\n');
  const detectedScenes = lines.filter(l => /^(INT\.|EXT\.|INT\.\/EXT\.|EXT\.\/INT\.|I\/E\.)/i.test(l.trim())).length;
  const charCount = scriptText.length;
  const maxChars = 15000;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scriptText.trim()) return;
    onAnalyze(scriptText, title);
  };

  const handleResetDemo = () => {
    setScriptText(DEMO_SCRIPT);
    setTitle('Roadside to Chateau (Demo Excerpt)');
  };

  return (
    <div className="bg-white dark:bg-[#141619] border border-[#EEEEEE] dark:border-[#22252C] rounded-lg p-5 sm:p-6 mb-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="text-base sm:text-lg font-semibold text-[#111111] dark:text-[#FFFFFF] flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#3B82F6]" />
            Screenplay Dossier Input
          </h2>
          <p className="text-xs text-[#717171] dark:text-[#9CA3AF] mt-0.5">
            Paste screenplay pages or slugline excerpts. Clearance Compass extracts brands, public figures, music, and locations.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleResetDemo}
            className="px-3 py-1.5 text-xs font-medium bg-[#FAFAFA] dark:bg-[#1C1F26] text-[#4B5563] dark:text-[#D1D5DB] hover:bg-[#F3F4F6] dark:hover:bg-[#252A34] rounded border border-[#E5E7EB] dark:border-[#2D323C] transition-colors flex items-center gap-1.5"
            title="Reload the 4-scene hackathon demo script"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Demo Script
          </button>
          <button
            type="button"
            onClick={onLoadSample}
            className="px-3 py-1.5 text-xs font-medium bg-[#EFF6FF] dark:bg-[#1E293B] text-[#2563EB] dark:text-[#60A5FA] hover:bg-[#DBEAFE] dark:hover:bg-[#283548] rounded border border-[#BFDBFE] dark:border-[#3B82F6]/30 transition-colors flex items-center gap-1.5"
            title="Inspect instant verified analysis results without waiting"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Instant Verified Sample
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-[11px] font-mono font-medium text-[#717171] dark:text-[#9CA3AF] mb-1.5 uppercase tracking-wider">
            Screenplay Title / Episode Identifier
          </label>
          <input
            id="input-script-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Untitled Road Trip Feature - Scene 1-4"
            className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#0E1013] border border-[#E5E7EB] dark:border-[#282C35] rounded text-[#111111] dark:text-[#E5E7EB] placeholder-[#9CA3AF] focus:outline-none focus:border-[#111111] dark:focus:border-white transition-colors"
            disabled={isAnalyzing}
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-[11px] font-mono font-medium text-[#717171] dark:text-[#9CA3AF] uppercase tracking-wider">
              Screenplay Text (Sluglines: INT. / EXT.)
            </label>
            <div className="flex items-center gap-3 text-xs font-mono text-[#717171] dark:text-[#9CA3AF]">
              <span>Detected Scenes: <strong className="text-[#111111] dark:text-white">{detectedScenes || 1}</strong></span>
              <span>
                Length: <strong className={charCount > maxChars ? 'text-red-500' : 'text-[#111111] dark:text-white'}>{charCount}</strong>/{maxChars}
              </span>
            </div>
          </div>

          <textarea
            id="textarea-script"
            value={scriptText}
            onChange={(e) => setScriptText(e.target.value)}
            rows={8}
            placeholder="INT. COFFEE SHOP - DAY..."
            className="w-full p-3.5 font-mono text-xs sm:text-sm bg-[#FAFAFA] dark:bg-[#0E1013] border border-[#E5E7EB] dark:border-[#282C35] rounded text-[#111111] dark:text-[#E5E7EB] placeholder-[#9CA3AF] focus:outline-none focus:border-[#111111] dark:focus:border-white resize-y leading-relaxed transition-colors"
            disabled={isAnalyzing}
          />
        </div>

        {/* Info & Guardrail Notice */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#555555] dark:text-[#9CA3AF] bg-[#FAFAFA] dark:bg-[#111317] p-3.5 rounded-lg border border-[#EEEEEE] dark:border-[#202329]">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-[#3B82F6] shrink-0" />
            <span>
              <strong>Pipeline:</strong> Entity Extraction → Precleared Check → Multi-Round Researcher ↔ Critic Grounding Loop (Capped at 2 rounds, max 15 entities).
            </span>
          </div>

          <button
            id="btn-run-agent"
            type="submit"
            disabled={isAnalyzing || !scriptText.trim()}
            className="w-full sm:w-auto px-5 py-2.5 rounded font-medium text-xs sm:text-sm bg-[#111111] text-white hover:bg-[#222222] dark:bg-[#FFFFFF] dark:text-[#111111] dark:hover:bg-[#F3F4F6] disabled:opacity-40 transition-colors flex items-center justify-center gap-2 font-mono tracking-wide"
          >
            {isAnalyzing ? (
              <>
                <div className="w-4 h-4 border-2 border-white dark:border-[#111111] border-t-transparent rounded-full animate-spin"></div>
                <span>Executing Agent Triage...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 text-white dark:text-[#111111]" />
                <span>Run Clearance Agent</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
