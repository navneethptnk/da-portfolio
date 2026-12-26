import { motion } from 'framer-motion';
import { TRACK_RECORD } from '../data/portfolioData';
import {
  ITEM_VARIANTS,
  REVEAL_VIEWPORT,
  SECTION_VARIANTS,
  STAGGER_CONTAINER_VARIANTS,
} from '../lib/motion';

export function TrackRecord() {
  return (
    <section id="track-record" className="border-b border-[#222222]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* Section Header */}
        <motion.div
          variants={SECTION_VARIANTS}
          initial="hidden"
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#222222] pb-4 mb-8 sm:mb-10"
        >
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs tracking-[0.08em] uppercase text-[#FF2A2A]">
              04
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-[-0.03em] uppercase text-white">
              TRACK RECORD
            </h2>
          </div>
          <span className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#888888]">
            LEDGER // CHRONOLOGY
          </span>
        </motion.div>

        {/* Compact Horizontal Ledger */}
        <motion.div
          variants={STAGGER_CONTAINER_VARIANTS}
          initial="hidden"
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          className="border border-[#222222] divide-y divide-[#222222]"
        >
          {TRACK_RECORD.map((row) => (
            <motion.div
              key={`${row.period}-${row.role}`}
              variants={ITEM_VARIANTS}
              className="group grid grid-cols-1 md:grid-cols-12 bg-black hover:bg-[#0A0A0A] transition-colors duration-200 ease-mechanical"
            >
              {/* Left: Monospace Date */}
              <div className="md:col-span-3 px-5 sm:px-6 py-4 sm:py-5 md:border-r border-[#222222] flex items-center">
                <span className="font-mono text-xs tracking-[0.08em] uppercase text-[#888888] group-hover:text-[#FF2A2A] transition-colors duration-200 ease-mechanical tabular-nums">
                  {row.period}
                </span>
              </div>

              {/* Right: Role + 1-Line Impact Statement */}
              <div className="md:col-span-9 px-5 sm:px-6 py-4 sm:py-5 flex flex-col lg:flex-row lg:items-baseline gap-1 lg:gap-2">
                <span className="font-sans text-sm sm:text-[15px] font-semibold text-white lg:shrink-0">
                  {row.role}
                </span>
                <span className="hidden lg:inline text-[#444444]" aria-hidden="true">
                  —
                </span>
                <span className="text-sm sm:text-[15px] text-[#888888] leading-relaxed">
                  {row.impact}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
