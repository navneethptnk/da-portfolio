import { CALIBRATION_SPECS } from '../data/portfolioData';

export function CalibrationStrip() {
  return (
    <section
      aria-label="Off-grid calibration specifications"
      className="border-b border-[#222222] bg-[#0A0A0A]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between divide-y lg:divide-y-0 lg:divide-x divide-[#222222]">
          {/* Section Prefix */}
          <div className="py-3 lg:pr-6 shrink-0">
            <span className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#FF2A2A]">
              OFF-GRID // SPECS
            </span>
          </div>

          {/* 3-Item Monospace Telemetry Row */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#222222]">
            {CALIBRATION_SPECS.map((spec) => (
              <div
                key={spec.label}
                className="py-3 md:px-5 lg:px-6 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 font-mono text-[11px] tracking-[0.08em] uppercase"
              >
                <span className="text-[#888888] shrink-0">{spec.label}</span>
                <span className="text-white">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
