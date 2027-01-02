"use client";

import { useEffect, useState } from "react";

interface HeroProps {
  year: number;
  theme?: string;
  dates?: string;
  location?: string;
  startDate?: string;
}

function useCountdown(targetDate?: string) {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    if (!targetDate) return;
    const target = new Date(`${targetDate}T09:00:00`).getTime();
    const tick = () => {
      const now = Date.now();
      const diff = Math.max(0, target - now);
      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return time;
}

export default function Hero({
  year,
  theme = "Generative AI for Healthcare",
  dates,
  location = "Virtual & In-Person",
  startDate,
}: HeroProps) {
  const t = useCountdown(startDate);

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#f4f8fd] dark:bg-[#0a0f1c] transition-colors duration-300 pt-24 pb-10"
    >
      {/* Light background — hidden in dark mode */}
      <div className="absolute inset-0 dark:hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-[#eaf3fe] via-[#f4f8fd] to-white" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(37,99,235,0.16),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_95%_100%,rgba(6,182,212,0.12),transparent_65%)]" />
      </div>

      {/* Dark background — only visible in dark mode */}
      <div className="absolute inset-0 hidden dark:block pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1c] via-[#0f172a] to-[#0a0f1c]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(37,99,235,0.25),transparent_65%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_90%_100%,rgba(0,246,255,0.12),transparent_60%)]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-12 text-center">
        {/* Date pill */}
        <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-blue-300 dark:border-blue-700/50 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/40 dark:to-cyan-950/40 shadow-[0_4px_20px_rgba(37,99,235,0.18)] mb-6">
          <span className="w-2 h-2 rounded-full bg-blue-500 dark:bg-cyan-400 animate-pulse shrink-0" />
          {dates && (
            <>
              <span className="text-xs sm:text-sm font-bold text-blue-900 dark:text-white">{dates}</span>
              <span className="text-blue-400 dark:text-blue-500 font-bold">•</span>
            </>
          )}
          <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">{location}</span>
        </div>

        {/* Title */}
        <h1 className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08] max-w-5xl mx-auto mb-4">
          International Conference on
          <br />
          <span className="text-gradient">Trends in Generative AI {year}</span>
        </h1>

        {/* Theme + tagline */}
        <p className="text-base sm:text-lg md:text-xl font-medium text-slate-600 dark:text-slate-300 mb-3 max-w-3xl mx-auto">
          Theme: <span className="text-slate-900 dark:text-white font-semibold">{theme}</span>
        </p>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mb-6 max-w-2xl mx-auto leading-relaxed">
          A global platform bringing together researchers, academics, healthcare professionals, and industry experts.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-8">
          <a
            href="#registration"
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base shadow-[0_8px_30px_rgba(37,99,235,0.35)] hover:shadow-[0_12px_40px_rgba(37,99,235,0.5)] transition-all"
          >
            Secure Your Spot →
          </a>
          <a
            href="#authors"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base border border-slate-200 dark:border-white/15 bg-white dark:bg-slate-900/70 text-slate-900 dark:text-white hover:border-blue-400/60 transition-all"
          >
            Call for Papers
          </a>
        </div>

        {/* Countdown only if a real startDate exists */}
        {startDate && (
          <div>
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-bold text-slate-500 dark:text-slate-400 mb-3">
              Conference Begins In
            </p>
            <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-2xl mx-auto">
              {[
                { label: "Days", value: t.days },
                { label: "Hours", value: t.hours },
                { label: "Minutes", value: t.minutes },
                { label: "Seconds", value: t.seconds },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl p-3 sm:p-5 border border-blue-200 dark:border-white/10 bg-white dark:bg-slate-900/70 shadow-[0_4px_20px_rgba(37,99,235,0.10)] relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-400" />
                  <div className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-gradient tabular-nums leading-none mb-2">
                    {String(item.value).padStart(2, "0")}
                  </div>
                  <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500 dark:text-slate-400">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
