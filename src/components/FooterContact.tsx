import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { REVEAL_VIEWPORT, SECTION_VARIANTS } from '../lib/motion';

export function FooterContact() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
  }

  return (
    <footer id="contact" className="bg-black">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-[max(2.5rem,env(safe-area-inset-bottom))]">
        <motion.div
          variants={SECTION_VARIANTS}
          initial="hidden"
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
        >
          <div className="font-mono text-xs tracking-[0.08em] uppercase text-[#888888] mb-5">
            <span className="text-[#FF2A2A]">05</span> // INITIATE CONTACT
          </div>

          <h2 className="font-sans font-bold tracking-[-0.04em] leading-[0.94] text-white text-[clamp(2.15rem,7vw,6.25rem)] uppercase max-w-[14ch] mb-10 sm:mb-12">
            LET&apos;S BUILD SOMETHING SHARP.
          </h2>

          {/* Contact Action Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#222222] bg-[#0A0A0A] divide-y lg:divide-y-0 lg:divide-x divide-[#222222]">
            {/* Copyable Email Button */}
            <div className="lg:col-span-6 p-5 sm:p-7 flex flex-col justify-between gap-4">
              <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#888888]">
                DIRECT DISPATCH // ONE-CLICK COPY
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                className="group w-full flex items-center justify-between gap-4 border border-[#222222] bg-black px-4 sm:px-5 py-4 text-left hover:border-[#FF2A2A] transition-colors duration-200 ease-mechanical cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF2A2A]"
              >
                <span className="font-mono text-xs sm:text-sm tracking-[0.04em] text-white truncate">
                  {copied ? (
                    <span className="text-[#FF2A2A] tracking-[0.08em]">COPIED TO CLIPBOARD</span>
                  ) : (
                    PROFILE.email
                  )}
                </span>

                <span className="shrink-0 text-[#888888] group-hover:text-[#FF2A2A] transition-colors duration-200 ease-mechanical">
                  {copied ? (
                    <Check size={16} strokeWidth={1.5} className="text-[#FF2A2A]" />
                  ) : (
                    <Copy size={16} strokeWidth={1.5} />
                  )}
                </span>
              </button>
            </div>

            {/* Direct External Channels */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#222222]">
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 sm:p-7 flex flex-col justify-between gap-6 hover:bg-black transition-colors duration-200 ease-mechanical"
              >
                <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#888888]">
                  CHANNEL 01
                </span>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.08em] uppercase text-white group-hover:text-[#FF2A2A] transition-colors duration-200 ease-mechanical">
                    LINKEDIN
                  </span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.5}
                    className="text-[#888888] group-hover:text-[#FF2A2A] group-hover:translate-x-[4px] transition-all duration-200 ease-mechanical"
                  />
                </div>
              </a>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 sm:p-7 flex flex-col justify-between gap-6 hover:bg-black transition-colors duration-200 ease-mechanical"
              >
                <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#888888]">
                  CHANNEL 02
                </span>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.08em] uppercase text-white group-hover:text-[#FF2A2A] transition-colors duration-200 ease-mechanical">
                    GITHUB
                  </span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.5}
                    className="text-[#888888] group-hover:text-[#FF2A2A] group-hover:translate-x-[4px] transition-all duration-200 ease-mechanical"
                  />
                </div>
              </a>

              <a
                href={PROFILE.links.deepcut}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 sm:p-7 flex flex-col justify-between gap-6 hover:bg-black transition-colors duration-200 ease-mechanical"
              >
                <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#888888]">
                  CHANNEL 03
                </span>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.08em] uppercase text-white group-hover:text-[#FF2A2A] transition-colors duration-200 ease-mechanical">
                    DEEPCUT
                  </span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.5}
                    className="text-[#888888] group-hover:text-[#FF2A2A] group-hover:translate-x-[4px] transition-all duration-200 ease-mechanical"
                  />
                </div>
              </a>
            </div>
          </div>

          {/* Bottom Legal / System Ledger */}
          <div className="mt-10 pt-5 border-t border-[#222222] flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-[10px] tracking-[0.08em] uppercase text-[#888888]">
            <span className="inline-flex items-center gap-2.5">
              <img
                src="/logo-np.png"
                alt="NP"
                width={18}
                height={18}
                className="h-[18px] w-[18px] border border-[#222222] bg-black object-contain"
              />
              <span>{PROFILE.name} // B.TECH CSE (2027)</span>
            </span>
            <span>PUNE · HYD · BLR · REMOTE</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
