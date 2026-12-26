import { motion } from 'framer-motion';
import { CAPABILITIES } from '../data/portfolioData';
import {
  ITEM_VARIANTS,
  REVEAL_VIEWPORT,
  SECTION_VARIANTS,
  STAGGER_CONTAINER_VARIANTS,
} from '../lib/motion';

export function CapabilitiesMatrix() {
  return (
    <section id="capabilities" className="border-b border-[#222222]">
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
              03
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-[-0.03em] uppercase text-white">
              CAPABILITIES MATRIX
            </h2>
          </div>
          <span className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#888888]">
            DISCIPLINES // 3-COLUMN SPEC
          </span>
        </motion.div>

        {/* Strict 3-Column Hairline Grid with Synchronized Row Baselines */}
        <motion.div
          variants={STAGGER_CONTAINER_VARIANTS}
          initial="hidden"
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          className="border border-[#222222] bg-[#0A0A0A]"
        >
          {/* Desktop: synchronized 3-column grid so row hairlines align horizontally */}
          <div className="hidden md:grid md:grid-cols-3">
            {CAPABILITIES.map((column, colIdx) => (
              <div
                key={column.index}
                className={`px-6 py-4 border-b border-[#222222] bg-black ${
                  colIdx < CAPABILITIES.length - 1 ? 'border-r border-[#222222]' : ''
                }`}
              >
                <h3 className="font-mono text-xs tracking-[0.08em] uppercase text-white">
                  <span className="text-[#FF2A2A]">{column.index}</span> / {column.title}
                </h3>
              </div>
            ))}

            {[0, 1, 2].map((rowIdx) =>
              CAPABILITIES.map((column, colIdx) => (
                <motion.div
                  key={`${column.index}-${rowIdx}`}
                  variants={ITEM_VARIANTS}
                  className={`px-6 py-4 text-sm text-[#B8B8B8] leading-snug hover:text-white transition-colors duration-200 ease-mechanical flex items-center ${
                    rowIdx < 2 ? 'border-b border-[#222222]' : ''
                  } ${colIdx < CAPABILITIES.length - 1 ? 'border-r border-[#222222]' : ''}`}
                >
                  {column.items[rowIdx]}
                </motion.div>
              ))
            )}
          </div>

          {/* Mobile: clean column-by-column stack */}
          <div className="grid grid-cols-1 md:hidden divide-y divide-[#222222]">
            {CAPABILITIES.map((column) => (
              <div key={column.index} className="flex flex-col">
                <div className="px-5 py-4 border-b border-[#222222] bg-black">
                  <h3 className="font-mono text-xs tracking-[0.08em] uppercase text-white">
                    <span className="text-[#FF2A2A]">{column.index}</span> / {column.title}
                  </h3>
                </div>
                <ul className="divide-y divide-[#222222]">
                  {column.items.map((item) => (
                    <li
                      key={item}
                      className="px-5 py-4 text-sm text-[#B8B8B8] leading-snug"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
