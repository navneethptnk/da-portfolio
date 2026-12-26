import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

function formatIST(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);
}

export function TelemetryBar() {
  const [istTime, setIstTime] = useState<string>(() => formatIST(new Date()));

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIstTime(formatIST(new Date()));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full bg-black border-b border-[#222222] pt-[env(safe-area-inset-top)]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))]">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-2.5 sm:py-3 min-h-[52px]">
          {/* Left: Identity */}
          <a
            href="#top"
            className="group inline-flex items-center gap-2 sm:gap-2.5 py-1 font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.08em] uppercase text-white hover:text-[#FF2A2A] transition-colors duration-200 ease-mechanical shrink-0"
          >
            <img
              src="/logo-np.png"
              alt="NP"
              width={22}
              height={22}
              className="h-5 w-5 sm:h-[22px] sm:w-[22px] border border-[#222222] bg-black object-contain group-hover:border-[#FF2A2A] transition-colors duration-200 ease-mechanical"
            />
            <span>{PROFILE.name}</span>
          </a>

          {/* Center: Live Telemetry Status */}
          <div className="order-3 lg:order-2 w-full lg:w-auto flex items-center justify-between lg:justify-start gap-3 pt-2 lg:pt-0 border-t lg:border-t-0 border-[#222222]">
            <div className="flex items-center gap-2 min-w-0">
              <span className="relative flex h-2 w-2 shrink-0 items-center justify-center" aria-hidden="true">
                <span className="telemetry-dot block h-1.5 w-1.5 bg-[#FF2A2A]" />
              </span>
              <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.08em] uppercase text-[#888888] truncate">
                {PROFILE.status}
              </span>
            </div>
            <div
              className="flex sm:hidden items-center gap-1 font-mono text-[10px] tracking-[0.08em] uppercase text-white tabular-nums shrink-0"
              aria-label="Current Indian Standard Time"
            >
              <span className="text-[#888888]">IST</span>
              <span>{istTime}</span>
            </div>
          </div>

          {/* Right: IST Clock + Minimal Links */}
          <div className="order-2 lg:order-3 flex items-center gap-3 sm:gap-5">
            <div
              className="hidden sm:flex items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] uppercase text-white tabular-nums border-r border-[#222222] pr-4"
              aria-label="Current Indian Standard Time"
            >
              <span className="text-[#888888]">IST</span>
              <span>{istTime}</span>
            </div>

            <nav aria-label="External links" className="flex items-center gap-2.5 sm:gap-4">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-0.5 py-1 font-mono text-[10px] sm:text-[11px] tracking-[0.08em] uppercase text-[#888888] hover:text-white transition-colors duration-200 ease-mechanical"
              >
                <span>GITHUB</span>
                <ArrowUpRight
                  size={12}
                  strokeWidth={1.5}
                  className="text-[#888888] group-hover:text-[#FF2A2A] group-hover:translate-x-[2px] transition-all duration-200 ease-mechanical"
                />
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-0.5 py-1 font-mono text-[10px] sm:text-[11px] tracking-[0.08em] uppercase text-[#888888] hover:text-white transition-colors duration-200 ease-mechanical"
              >
                <span>LINKEDIN</span>
                <ArrowUpRight
                  size={12}
                  strokeWidth={1.5}
                  className="text-[#888888] group-hover:text-[#FF2A2A] group-hover:translate-x-[2px] transition-all duration-200 ease-mechanical"
                />
              </a>
              <a
                href={PROFILE.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-0.5 py-1 font-mono text-[10px] sm:text-[11px] tracking-[0.08em] uppercase text-white hover:text-[#FF2A2A] transition-colors duration-200 ease-mechanical"
              >
                <span>RESUME</span>
                <ArrowUpRight
                  size={12}
                  strokeWidth={1.5}
                  className="text-[#FF2A2A] group-hover:translate-x-[2px] transition-transform duration-200 ease-mechanical"
                />
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
