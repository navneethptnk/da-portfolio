import type { ProjectItem } from '../data/portfolioData';

interface ArchivalPlateProps {
  project: ProjectItem;
}

export function ArchivalPlate({ project }: ArchivalPlateProps) {
  return (
    <div className="relative border-b border-[#222222] bg-black px-4 sm:px-5 py-4 overflow-hidden">
      {/* Top Archival Plate Header */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-mono text-[9px] sm:text-[10px] tracking-[0.08em] uppercase text-[#888888] mb-3">
        <span>
          {project.plateCode} // <span className="text-white">{project.aspectLabel}</span>
        </span>
        <span className="group-hover:text-[#FF2A2A] transition-colors duration-200 ease-mechanical">
          {project.systemTag}
        </span>
      </div>

      {/* Criterion / Architectural Wireframe Schematic */}
      <div className="relative min-h-[96px] sm:h-28 border border-[#222222] bg-[#050505] flex items-center justify-center py-3 sm:py-0">
        {/* Corner Registration Marks */}
        <span className="absolute top-1.5 left-1.5 font-mono text-[9px] leading-none text-[#444444] select-none">+</span>
        <span className="absolute top-1.5 right-1.5 font-mono text-[9px] leading-none text-[#444444] select-none">+</span>
        <span className="absolute bottom-1.5 left-1.5 font-mono text-[9px] leading-none text-[#444444] select-none">+</span>
        <span className="absolute bottom-1.5 right-1.5 font-mono text-[9px] leading-none text-[#444444] select-none">+</span>

        {project.schematic === 'nl2sql' && (
          <div className="w-[90%] sm:w-[86%] flex items-center justify-between gap-1 sm:gap-1.5 font-mono text-[8px] sm:text-[9px] tracking-[0.06em] sm:tracking-[0.08em]">
            <div className="border border-[#222222] px-1.5 sm:px-2 py-1.5 text-[#888888] text-center truncate">
              SCHEMA RAG
            </div>
            <span className="text-[#444444] shrink-0">→</span>
            <div className="border border-[#FF2A2A] px-1.5 sm:px-2 py-1.5 text-white text-center truncate">
              GUARDRAILS
            </div>
            <span className="text-[#444444] shrink-0">→</span>
            <div className="border border-[#222222] px-1.5 sm:px-2 py-1.5 text-[#888888] text-center truncate">
              BI OUTPUT
            </div>
          </div>
        )}

        {project.schematic === 'diarization' && (
          <div className="w-[88%] sm:w-[82%] flex flex-col gap-2">
            <div className="flex items-end justify-between gap-1 h-9 px-2 border-b border-[#222222] pb-1.5">
              {[35, 72, 48, 90, 62, 84, 30, 68, 95, 52, 76, 40, 82, 58].map((height, idx) => (
                <div
                  key={idx}
                  style={{ height: `${height}%` }}
                  className={`w-full transition-colors duration-200 ease-mechanical ${
                    idx >= 3 && idx <= 8
                      ? 'bg-[#FF2A2A]'
                      : 'bg-[#222222] group-hover:bg-[#333333]'
                  }`}
                />
              ))}
            </div>
            <div className="flex justify-between gap-2 font-mono text-[8px] sm:text-[9px] tracking-[0.06em] sm:tracking-[0.08em] text-[#666666]">
              <span>PYANNOTE // DIARIZED</span>
              <span className="text-[#888888]">IB → PHQ-8 XGBOOST</span>
            </div>
          </div>
        )}

        {project.schematic === 'quantvista' && (
          <div className="w-[90%] sm:w-[86%] flex items-center justify-between gap-1 sm:gap-1.5 font-mono text-[8px] sm:text-[9px] tracking-[0.06em] sm:tracking-[0.08em]">
            <div className="border border-[#222222] px-1.5 sm:px-2 py-1.5 text-[#888888] text-center truncate">
              PANDAS ETL
            </div>
            <span className="text-[#444444] shrink-0">→</span>
            <div className="border border-[#FF2A2A] px-1.5 sm:px-2 py-1.5 text-white text-center truncate">
              BI MODEL
            </div>
            <span className="text-[#444444] shrink-0">→</span>
            <div className="border border-[#222222] px-1.5 sm:px-2 py-1.5 text-[#888888] text-center truncate">
              DAX + XLS
            </div>
          </div>
        )}

        {project.schematic === 'deepcut' && (
          <div className="w-[90%] sm:w-[86%] grid grid-cols-2 lg:grid-cols-4 gap-1.5 font-mono text-[8px] sm:text-[9px] tracking-[0.06em] sm:tracking-[0.08em]">
            {['REST APIS', 'GRAPHQL', 'POSTGRES RLS', 'VAULT ETL'].map((node, idx) => (
              <div
                key={node}
                className={`border px-1.5 py-1.5 sm:py-2 text-center truncate transition-colors duration-200 ease-mechanical ${
                  idx === 2
                    ? 'border-[#FF2A2A] text-white'
                    : 'border-[#222222] text-[#666666] group-hover:border-[#333333]'
                }`}
              >
                {node}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
