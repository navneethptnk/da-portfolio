import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';
import { MECHANICAL_EASE } from '../lib/motion';

export function HeroSection() {
  return (
    <section id="top" className="border-b border-[#222222]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-24 pb-12 sm:pb-16">
        {/* Section Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: MECHANICAL_EASE }}
          className="flex items-center justify-between border-b border-[#222222] pb-3 mb-8 sm:mb-12"
        >
          <span className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#888888]">
            <span className="text-[#FF2A2A]">01</span> // ARCHITECTURAL DOSSIER
          </span>
          <span className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#888888] hidden sm:inline">
            DATA · STRATEGY · APPLIED SYSTEMS
          </span>
        </motion.div>

        {/* High-Contrast Typographic Statement */}
        <div className="mb-8 sm:mb-10">
          <h1 className="font-sans font-bold tracking-[-0.04em] leading-[0.92] text-white text-[clamp(2.25rem,9.2vw,8rem)] uppercase">
            {HERO_DATA.headlines.map((line, idx) => (
              <motion.span
                key={line}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.07,
                  ease: MECHANICAL_EASE,
                }}
                className="block"
              >
                {line}
              </motion.span>
            ))}
          </h1>
        </div>

        {/* Concise Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.22, ease: MECHANICAL_EASE }}
          className="max-w-[60ch] text-base sm:text-lg lg:text-xl text-[#888888] leading-[1.45] tracking-[-0.015em] mb-10 sm:mb-12"
        >
          {HERO_DATA.subheadline}
        </motion.p>

        {/* 3-Column Bordered Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.28, ease: MECHANICAL_EASE }}
          className="grid grid-cols-1 md:grid-cols-3 border border-[#222222] bg-[#0A0A0A] divide-y md:divide-y-0 md:divide-x divide-[#222222] mb-8 sm:mb-10"
        >
          {HERO_DATA.metadata.map((item) => (
            <div key={item.label} className="p-4 sm:p-5">
              <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#888888] mb-1.5">
                {item.label}
              </div>
              <div className="text-sm font-medium text-white leading-snug">
                {item.value}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Primary Actions */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.34, ease: MECHANICAL_EASE }}
          className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
        >
          <a
            href="#work"
            className="group inline-flex items-center justify-center sm:justify-start gap-3 bg-white text-black px-6 py-3.5 min-h-[44px] font-mono text-xs font-semibold tracking-[0.08em] uppercase border border-white hover:bg-[#FF2A2A] hover:border-[#FF2A2A] hover:text-white transition-colors duration-200 ease-mechanical"
          >
            <span>VIEW SELECTED WORK</span>
            <ArrowDown
              size={14}
              strokeWidth={1.5}
              className="group-hover:translate-y-[2px] transition-transform duration-200 ease-mechanical"
            />
          </a>

          <a
            href="#contact"
            className="group inline-flex items-center justify-center sm:justify-start gap-3 bg-black text-white px-6 py-3.5 min-h-[44px] font-mono text-xs font-medium tracking-[0.08em] uppercase border border-[#222222] hover:border-[#FF2A2A] hover:text-[#FF2A2A] transition-colors duration-200 ease-mechanical"
          >
            <span>GET IN TOUCH</span>
            <ArrowUpRight
              size={14}
              strokeWidth={1.5}
              className="text-[#888888] group-hover:text-[#FF2A2A] group-hover:translate-x-[4px] transition-all duration-200 ease-mechanical"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
