import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import {
  ITEM_VARIANTS,
  REVEAL_VIEWPORT,
  SECTION_VARIANTS,
  STAGGER_CONTAINER_VARIANTS,
} from '../lib/motion';
import { ArchivalPlate } from './ArchivalPlate';

export function SelectedWork() {
  return (
    <section id="work" className="border-b border-[#222222]">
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
              02
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-[-0.03em] uppercase text-white">
              SELECTED WORK
            </h2>
          </div>
          <span className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#888888]">
            INDEX // 01–04
          </span>
        </motion.div>

        {/* Asymmetric 2-Column Architectural Grid Separated by 1px Hairlines */}
        <motion.div
          variants={STAGGER_CONTAINER_VARIANTS}
          initial="hidden"
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 pl-[1px] pt-[1px]"
        >
          {PROJECTS.map((project) => {
            const isLinked = Boolean(project.link);
            const CardContent = (
              <div className="flex flex-col h-full justify-between">
                <div>
                  <ArchivalPlate project={project} />

                  <div className="p-5 sm:p-7">
                    {/* Index + Title + Arrow */}
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <div className="font-mono text-xs tracking-[0.08em] uppercase text-[#FF2A2A] mb-1.5">
                          {project.index} //
                        </div>
                        <h3 className="font-sans text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-white uppercase">
                          {project.title}
                        </h3>
                      </div>

                      <div className="pt-1 shrink-0">
                        <ArrowUpRight
                          size={18}
                          strokeWidth={1.5}
                          className="text-[#888888] group-hover:text-[#FF2A2A] group-hover:translate-x-[4px] transition-all duration-200 ease-mechanical"
                        />
                      </div>
                    </div>

                    {/* Subtitle */}
                    <p className="font-mono text-[11px] tracking-[0.06em] uppercase text-[#888888] mb-4">
                      {project.subtitle}
                    </p>

                    {/* 1-Line Problem / Outcome Summary */}
                    <p className="text-sm sm:text-[15px] text-[#B8B8B8] leading-relaxed mb-6">
                      {project.summary}
                    </p>
                  </div>
                </div>

                {/* Stack Tags */}
                <div className="px-5 sm:px-7 pb-5 sm:pb-7 pt-0 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#222222] bg-black px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] uppercase text-[#888888] group-hover:border-[#333333] group-hover:text-white transition-colors duration-200 ease-mechanical"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {isLinked && (
                    <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#FF2A2A]">
                      LIVE DEPLOYMENT
                    </span>
                  )}
                </div>
              </div>
            );

            return (
              <motion.article
                key={project.id}
                variants={ITEM_VARIANTS}
                className={`${project.spanClass} group relative -ml-[1px] -mt-[1px] bg-[#0A0A0A] border border-[#222222] hover:border-[#FF2A2A] hover:z-10 transition-colors duration-200 ease-mechanical`}
              >
                {isLinked ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.index} ${project.title} — ${project.subtitle} (opens live project)`}
                    className="block h-full focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF2A2A]"
                  >
                    {CardContent}
                  </a>
                ) : (
                  <div className="h-full">{CardContent}</div>
                )}
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
