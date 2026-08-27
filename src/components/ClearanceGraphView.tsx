import React from 'react';
import { Scene, ExtractedEntity } from '../types';
import { RiskStamp } from './RiskStamp';
import { getCategoryIcon, getCategoryLabel } from './SceneCard';
import { Layers, ShieldCheck, Compass, GitBranch, ArrowRight } from 'lucide-react';

interface ClearanceGraphViewProps {
  scenes: Scene[];
  onSelectEntity: (entity: ExtractedEntity) => void;
  activeFilter?: string;
}

export const ClearanceGraphView: React.FC<ClearanceGraphViewProps> = ({
  scenes,
  onSelectEntity,
  activeFilter = 'all'
}) => {
  return (
    <div className="bg-white dark:bg-[#141619] border border-[#EEEEEE] dark:border-[#22252C] rounded-lg p-5 sm:p-6 mb-6 overflow-x-auto">
      <div className="flex items-center justify-between gap-3 border-b border-[#EEEEEE] dark:border-[#202329] pb-4 mb-6">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-[#111111] dark:text-[#FFFFFF] flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-[#3B82F6]" />
            Clearance Graph & Scene Risk Map
          </h3>
          <p className="text-xs text-[#717171] dark:text-[#9CA3AF] mt-0.5">
            Visual risk map mapping scene timeline to rights categories and clearance disposition
          </p>
        </div>
        <span className="text-xs font-mono bg-[#FAFAFA] dark:bg-[#1C1F26] px-3 py-1 rounded border border-[#E5E7EB] dark:border-[#2D323C] text-[#4B5563] dark:text-[#CBD5E1]">
          {scenes.length} Scenes • {scenes.reduce((acc, s) => acc + s.entities.length, 0)} Nodes
        </span>
      </div>

      {/* Graph Timeline Tracks */}
      <div className="space-y-5 min-w-[700px]">
        {scenes.map((scene) => (
          <div
            key={scene.sceneNumber}
            className="bg-[#FAFAFA] dark:bg-[#101216] border border-[#EEEEEE] dark:border-[#22252C] rounded-lg p-4 relative"
          >
            {/* Scene Node Identifier */}
            <div className="flex items-center gap-3 mb-3.5 border-b border-[#EEEEEE] dark:border-[#1E2127] pb-2.5">
              <span className="px-2 py-0.5 rounded bg-[#111111] dark:bg-[#FFFFFF] text-white dark:text-[#111111] font-mono text-[11px] font-bold">
                SCENE {scene.sceneNumber}
              </span>
              <span className="font-mono font-semibold text-xs sm:text-sm text-[#111111] dark:text-[#FFFFFF] truncate">
                {scene.slugline}
              </span>
              <span className="text-[11px] font-mono text-[#717171] dark:text-[#9CA3AF] ml-auto">
                {scene.entities.length} {scene.entities.length === 1 ? 'entity' : 'entities'}
              </span>
            </div>

            {/* Entity Nodes in Scene */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {scene.entities.map((entity) => {
                const CatIcon = getCategoryIcon(entity.category);
                const isPrecleared = entity.isPrecleared || entity.riskLevel === 'CLEARED';

                return (
                  <button
                    key={entity.id}
                    onClick={() => onSelectEntity(entity)}
                    className="text-left p-3.5 rounded-lg border border-[#EEEEEE] dark:border-[#242730] bg-white dark:bg-[#16181D] hover:border-[#111111] dark:hover:border-white transition-all group flex flex-col justify-between relative"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-[#F3F4F6] dark:bg-[#1F232B] text-[#4B5563] dark:text-[#CBD5E1]">
                          <CatIcon className="w-3 h-3 text-[#3B82F6]" />
                          {getCategoryLabel(entity.category)}
                        </span>
                        <RiskStamp
                          level={entity.riskLevel}
                          isPrecleared={isPrecleared}
                          size="sm"
                          showIcon={false}
                        />
                      </div>

                      <h4 className="font-semibold text-xs sm:text-sm text-[#111111] dark:text-[#FFFFFF] group-hover:text-[#3B82F6] transition-colors line-clamp-1 mb-1">
                        {entity.name}
                      </h4>

                      <p className="text-[11px] text-[#555555] dark:text-[#9CA3AF] line-clamp-2 leading-relaxed">
                        {entity.summaryFinding}
                      </p>
                    </div>

                    <div className="pt-2 mt-3 border-t border-[#EEEEEE] dark:border-[#22252C] flex items-center justify-between text-[10px] font-mono text-[#717171] dark:text-[#9CA3AF]">
                      <span>Confidence: {Math.round(entity.confidence * 100)}%</span>
                      <span className="text-[#3B82F6] flex items-center gap-0.5 group-hover:underline">
                        Audit Dossier <ArrowRight className="w-2.5 h-2.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
