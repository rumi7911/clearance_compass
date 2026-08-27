import React, { useState, useEffect } from 'react';
import { AnalysisResult, ExtractedEntity, PreclearedRecord, AnalysisProgressEvent } from './types';
import { VERIFIED_SAMPLE_ANALYSIS, INITIAL_PRECLEARED_RECORDS } from './data/seedData';
import { Header } from './components/Header';
import { SummaryMetricsBar } from './components/SummaryMetricsBar';
import { ScriptEditor } from './components/ScriptEditor';
import { ExecutionFeed } from './components/ExecutionFeed';
import { SceneCard } from './components/SceneCard';
import { ClearanceGraphView } from './components/ClearanceGraphView';
import { EntityDetailModal } from './components/EntityDetailModal';
import { PreclearedRegistryModal } from './components/PreclearedRegistryModal';
import { ExportReportModal } from './components/ExportReportModal';
import {
  FolderArchive,
  GitBranch,
  Search,
  Filter,
  Layers,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  FileCheck,
  RefreshCw,
  Scale
} from 'lucide-react';

export default function App() {
  // Theme State
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('clearance_compass_theme') === 'dark';
    }
    return false;
  });

  // Apply dark mode class to <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('clearance_compass_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('clearance_compass_theme', 'light');
    }
  }, [darkMode]);

  // Main Analysis State (Initialized with instant Verified Sample Analysis)
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(VERIFIED_SAMPLE_ANALYSIS);
  const [preclearedRecords, setPreclearedRecords] = useState<PreclearedRecord[]>(INITIAL_PRECLEARED_RECORDS);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [executionEvents, setExecutionEvents] = useState<AnalysisProgressEvent[]>([]);
  const [currentExecutionMessage, setCurrentExecutionMessage] = useState<string>('');

  // UI View & Filter Controls
  const [viewMode, setViewMode] = useState<'dossier' | 'graph'>('dossier');
  const [showScriptInput, setShowScriptInput] = useState<boolean>(false);
  const [riskFilter, setRiskFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals
  const [selectedEntity, setSelectedEntity] = useState<ExtractedEntity | null>(null);
  const [showRegistryModal, setShowRegistryModal] = useState<boolean>(false);
  const [showExportModal, setShowExportModal] = useState<boolean>(false);

  // Fetch precleared records on mount
  useEffect(() => {
    fetch('/api/precleared')
      .then(res => res.json())
      .then(data => {
        if (data?.records && Array.isArray(data.records)) {
          setPreclearedRecords(data.records);
        }
      })
      .catch(() => {
        // Fallback to initial seeds
      });
  }, []);

  // Run live analysis via SSE stream
  const handleAnalyzeScript = async (script: string, title: string) => {
    setIsAnalyzing(true);
    setExecutionEvents([]);
    setCurrentExecutionMessage('Connecting to Clearance Compass agent pipeline...');

    try {
      const response = await fetch('/api/analyze/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ script, title })
      });

      if (!response.ok || !response.body) {
        throw new Error('Streaming API call failed, falling back to standard JSON API');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const event: AnalysisProgressEvent = JSON.parse(line.slice(6));
              setExecutionEvents(prev => [...prev, event]);
              if (event.message) setCurrentExecutionMessage(event.message);

              if (event.type === 'complete' && event.data) {
                setAnalysis(event.data);
                setShowScriptInput(false);
              }
            } catch (jsonErr) {
              console.error('Failed to parse SSE event:', jsonErr);
            }
          }
        }
      }
    } catch (err) {
      console.warn('Streaming error, falling back to standard JSON endpoint:', err);
      // Standard JSON fallback
      try {
        const res = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ script, title })
        });
        const result = await res.json();
        if (result && result.scenes) {
          setAnalysis(result);
          setShowScriptInput(false);
        }
      } catch (jsonErr) {
        console.error('Analysis failed:', jsonErr);
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Load Sample Action
  const handleLoadSample = () => {
    setAnalysis(VERIFIED_SAMPLE_ANALYSIS);
    setShowScriptInput(false);
    setExecutionEvents([]);
    setCurrentExecutionMessage('');
  };

  // Add Precleared Record Action
  const handleAddPreclearedRecord = async (recordData: Omit<PreclearedRecord, 'id'>) => {
    try {
      const res = await fetch('/api/precleared', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(recordData)
      });
      const data = await res.json();
      if (data?.record) {
        setPreclearedRecords(prev => [data.record, ...prev]);
      }
    } catch (err) {
      const localNew: PreclearedRecord = {
        ...recordData,
        id: `pre-${Date.now()}`
      };
      setPreclearedRecords(prev => [localNew, ...prev]);
    }
  };

  // Human Sign-Off update handler
  const handleUpdateSignOff = (
    entityId: string,
    status: 'pending' | 'approved' | 'flagged' | 'waived',
    notes?: string
  ) => {
    if (!analysis) return;
    const updatedScenes = analysis.scenes.map(scn => ({
      ...scn,
      entities: scn.entities.map(ent => {
        if (ent.id === entityId) {
          return {
            ...ent,
            signOffStatus: status,
            signOffNotes: notes !== undefined ? notes : ent.signOffNotes
          };
        }
        return ent;
      })
    }));

    setAnalysis({
      ...analysis,
      scenes: updatedScenes
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFDFD] dark:bg-[#0E1013] text-[#111111] dark:text-[#E8E6E1] transition-colors">
      {/* Header */}
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenRegistry={() => setShowRegistryModal(true)}
        onOpenExport={() => setShowExportModal(true)}
        onLoadSample={handleLoadSample}
        onToggleScriptInput={() => setShowScriptInput(prev => !prev)}
        showScriptInput={showScriptInput}
        preclearedCount={preclearedRecords.length}
        referenceDate={analysis?.referenceDate || '2026-08-27'}
        isAnalyzing={isAnalyzing}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {/* Script Input Drawer if toggled */}
        {showScriptInput && (
          <ScriptEditor
            onAnalyze={handleAnalyzeScript}
            isAnalyzing={isAnalyzing}
            onLoadSample={handleLoadSample}
          />
        )}

        {/* Live Execution Progress Feed */}
        <ExecutionFeed
          events={executionEvents}
          isAnalyzing={isAnalyzing}
          currentMessage={currentExecutionMessage}
        />

        {/* Triage Summary Metrics Bar */}
        <SummaryMetricsBar
          analysis={analysis}
          activeFilter={riskFilter}
          onSelectFilter={(f) => setRiskFilter(f)}
        />

        {/* Toolbar & Filter Controls */}
        <div className="bg-white dark:bg-[#141619] border border-[#EEEEEE] dark:border-[#22252C] rounded-lg p-3 sm:p-4 mb-6 flex flex-wrap items-center justify-between gap-3">
          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 bg-[#FAFAFA] dark:bg-[#101216] p-1 rounded border border-[#EEEEEE] dark:border-[#22252C] text-xs font-mono">
            <button
              onClick={() => setViewMode('dossier')}
              className={`px-3 py-1.5 rounded font-medium transition-all flex items-center gap-1.5 ${
                viewMode === 'dossier'
                  ? 'bg-[#111111] dark:bg-[#FFFFFF] text-white dark:text-[#111111]'
                  : 'text-[#666666] dark:text-[#9CA3AF] hover:text-[#111111]'
              }`}
            >
              <FolderArchive className="w-3.5 h-3.5" />
              <span>Scene Dossiers</span>
            </button>
            <button
              onClick={() => setViewMode('graph')}
              className={`px-3 py-1.5 rounded font-medium transition-all flex items-center gap-1.5 ${
                viewMode === 'graph'
                  ? 'bg-[#111111] dark:bg-[#FFFFFF] text-white dark:text-[#111111]'
                  : 'text-[#666666] dark:text-[#9CA3AF] hover:text-[#111111]'
              }`}
            >
              <GitBranch className="w-3.5 h-3.5" />
              <span>Clearance Graph</span>
            </button>
          </div>

          {/* Search & Category Filter */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {/* Category Dropdown */}
            <div className="relative">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-1.5 rounded bg-white dark:bg-[#16181D] border border-[#E5E7EB] dark:border-[#2D323C] text-[#111111] dark:text-[#E2E8F0] focus:outline-none focus:border-[#111111] dark:focus:border-white font-mono transition-colors"
              >
                <option value="all">All Categories</option>
                <option value="brand_trademark">Brands & Trademarks</option>
                <option value="song_composition">Music & Compositions</option>
                <option value="public_figure">Public Figures</option>
                <option value="archival_footage_photo">Archival Footage</option>
                <option value="named_location">Locations & Architecture</option>
                <option value="artwork_literary">Art & Literary</option>
              </select>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#9CA3AF] absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search rights holder, brand..."
                className="pl-8 pr-3 py-1.5 rounded bg-white dark:bg-[#16181D] border border-[#E5E7EB] dark:border-[#2D323C] text-[#111111] dark:text-[#E2E8F0] placeholder-[#9CA3AF] focus:outline-none focus:border-[#111111] dark:focus:border-white w-44 sm:w-56 font-mono transition-colors"
              />
            </div>
          </div>
        </div>

        {/* View Mode Content */}
        {analysis && analysis.scenes && (
          viewMode === 'dossier' ? (
            <div className="space-y-6">
              {analysis.scenes.map((scene) => (
                <SceneCard
                  key={scene.sceneNumber}
                  scene={scene}
                  onSelectEntity={(ent) => setSelectedEntity(ent)}
                  onUpdateSignOff={handleUpdateSignOff}
                  filterRisk={riskFilter}
                  searchQuery={searchQuery}
                  categoryFilter={categoryFilter}
                />
              ))}
            </div>
          ) : (
            <ClearanceGraphView
              scenes={analysis.scenes}
              onSelectEntity={(ent) => setSelectedEntity(ent)}
              activeFilter={riskFilter}
            />
          )
        )}
      </main>

      {/* Footer & Legal Disclaimer */}
      <footer className="border-t border-[#EEEEEE] dark:border-[#202329] bg-[#FAFAFA] dark:bg-[#0A0C0E] py-6 px-4 sm:px-6 text-xs text-[#717171] dark:text-[#9CA3AF] mt-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-[#3B82F6]" />
            <span>
              <strong>Clearance Compass:</strong> AI-powered rights triage and legal research agent for entertainment productions.
            </span>
          </div>
          <div className="font-mono text-[11px] text-center sm:text-right">
            <span>Grounding Reference Date: {analysis?.referenceDate || '2026-08-27'}</span>
            <span className="mx-2">•</span>
            <span>Agentic Cinema: The Blockbuster Hackathon</span>
          </div>
        </div>
      </footer>

      {/* Entity Deep-Dive Dossier Modal */}
      {selectedEntity && (
        <EntityDetailModal
          entity={selectedEntity}
          onClose={() => setSelectedEntity(null)}
          onUpdateSignOff={handleUpdateSignOff}
          referenceDate={analysis?.referenceDate || '2026-08-27'}
        />
      )}

      {/* Precleared Rights Registry Modal */}
      {showRegistryModal && (
        <PreclearedRegistryModal
          records={preclearedRecords}
          onClose={() => setShowRegistryModal(false)}
          onAddRecord={handleAddPreclearedRecord}
        />
      )}

      {/* Export Report Modal */}
      {showExportModal && (
        <ExportReportModal
          analysis={analysis}
          onClose={() => setShowExportModal(false)}
        />
      )}
    </div>
  );
}
