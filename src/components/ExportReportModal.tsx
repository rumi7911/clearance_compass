import React, { useState } from 'react';
import { AnalysisResult } from '../types';
import { X, Copy, Check, Download, Printer, FileText } from 'lucide-react';

interface ExportReportModalProps {
  analysis: AnalysisResult | null;
  onClose: () => void;
}

export const ExportReportModal: React.FC<ExportReportModalProps> = ({
  analysis,
  onClose
}) => {
  if (!analysis) return null;

  const [copied, setCopied] = useState(false);

  const generateMarkdown = (): string => {
    let md = `# CLEARANCE COMPASS — SCREENPLAY LEGAL RIGHTS REPORT\n\n`;
    md += `**Matter**: CC-2026-0827-SCR\n`;
    md += `**Script Title**: ${analysis.scriptTitle}\n`;
    md += `**Temporal Reference Date**: ${analysis.referenceDate}\n`;
    md += `**Generated**: ${new Date(analysis.timestamp).toUTCString()}\n\n`;

    md += `## 1. EXECUTIVE SUMMARY\n\n`;
    md += `- **Total Rights Mentions Assessed**: ${analysis.totalEntities}\n`;
    md += `- **Precleared Licenses On File**: ${analysis.preclearedCount}\n`;
    md += `- **Low Risk (Nominative / Fair Use)**: ${analysis.lowRiskCount}\n`;
    md += `- **Medium Risk (Greeking / Modification)**: ${analysis.mediumRiskCount}\n`;
    md += `- **High Risk (Direct Sync / Action Required)**: ${analysis.highRiskCount}\n`;
    md += `- **Unresolved / Inconclusive (Manual Legal Review)**: ${analysis.unresolvedCount}\n`;
    md += `- **Resolved Clearance Rate**: ${analysis.resolvedRate}%\n\n`;

    md += `> **LEGAL NOTICE**: This dossier is prepared as a preliminary research and triage aid for production legal departments. Formal human legal supervisor sign-off is required prior to camera roll and distribution.\n\n`;

    md += `## 2. SCENE-BY-SCENE RIGHTS INVENTORY\n\n`;

    for (const scene of analysis.scenes) {
      md += `### SCENE ${scene.sceneNumber}: ${scene.slugline}\n\n`;
      for (const ent of scene.entities) {
        md += `#### ${ent.name} [${ent.riskLevel}]\n`;
        md += `- **Category**: ${ent.category}\n`;
        md += `- **Rights Holder**: ${ent.rightsHolder}\n`;
        md += `- **Clearance Requirement**: ${ent.clearanceTypeNeeded}\n`;
        md += `- **Critic Confidence**: ${Math.round(ent.confidence * 100)}%\n`;
        if (ent.isPrecleared && ent.preclearedLicense) {
          md += `- **Precleared License Ref**: ${ent.preclearedLicense.licenseRef}\n`;
        }
        md += `- **Legal Finding**: ${ent.summaryFinding}\n`;
        if (ent.actionItems.length > 0) {
          md += `- **Action Items**:\n`;
          for (const act of ent.actionItems) {
            md += `  - [ ] ${act}\n`;
          }
        }
        md += `\n`;
      }
    }

    return md;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateMarkdown());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(analysis, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `clearance-dossier-${analysis.id}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div
        id="modal-export-report"
        className="bg-white dark:bg-[#141619] border border-[#EEEEEE] dark:border-[#22252C] rounded-xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-[#111111] dark:text-[#E5E7EB]"
        role="dialog"
      >
        <div className="bg-[#FAFAFA] dark:bg-[#101216] border-b border-[#EEEEEE] dark:border-[#202329] px-6 py-4 flex items-center justify-between gap-4 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-[#111111] dark:bg-[#FFFFFF] text-white dark:text-[#111111] flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#111111] dark:text-[#FFFFFF] tracking-tight">
                Export Clearance Dossier Report
              </h2>
              <p className="text-xs text-[#717171] dark:text-[#9CA3AF]">
                Complete production clearance audit report for legal supervisor
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="px-3 py-1.5 rounded text-xs font-medium bg-[#111111] text-white hover:bg-[#222222] dark:bg-[#FFFFFF] dark:text-[#111111] dark:hover:bg-[#F3F4F6] transition-colors flex items-center gap-1.5 font-mono"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#34D399]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Markdown'}</span>
            </button>
            <button
              onClick={handleDownloadJSON}
              className="px-3 py-1.5 rounded text-xs font-medium bg-white dark:bg-[#1C1F26] text-[#4B5563] dark:text-[#D1D5DB] hover:bg-[#F3F4F6] dark:hover:bg-[#252A34] border border-[#E5E7EB] dark:border-[#2D323C] transition-colors flex items-center gap-1.5 font-mono"
            >
              <Download className="w-3.5 h-3.5" />
              <span>JSON</span>
            </button>
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded text-xs font-medium bg-white dark:bg-[#1C1F26] text-[#4B5563] dark:text-[#D1D5DB] hover:bg-[#F3F4F6] dark:hover:bg-[#252A34] border border-[#E5E7EB] dark:border-[#2D323C] transition-colors flex items-center gap-1.5 font-mono"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded text-[#717171] dark:text-[#9CA3AF] hover:bg-[#F3F4F6] dark:hover:bg-[#1F232B] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto flex-1 font-mono text-xs text-[#333333] dark:text-[#CBD5E1] bg-[#FAFAFA] dark:bg-[#0E1013] m-4 rounded-lg border border-[#EEEEEE] dark:border-[#202329] leading-relaxed whitespace-pre-wrap select-all">
          {generateMarkdown()}
        </div>
      </div>
    </div>
  );
};
