"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { LogoutButton } from "./LogoutButton";
import { ToastProvider } from "./Toast";

// Tabs that manage their own search / don't need the top search bar
const HIDE_TOP_SEARCH_FOR = new Set([
  "overview",
  "conferences",
  "about_sections",
  "about_features",
  "deadlines",
  "speakers",
  "tracks",
  "committee_groups",
  "committee_members",
  "submission_guidelines",
]);

const TABS = [
  { key: "overview", label: "Overview", icon: "📊" },
  { key: "conferences", label: "Conferences", icon: "📅" },
  { key: "about_sections", label: "About Section", icon: "📝" },
  { key: "about_features", label: "About Features", icon: "✨" },
  { key: "deadlines", label: "Deadlines", icon: "⏰" },
  { key: "speakers", label: "Speakers", icon: "🎙️" },
  { key: "tracks", label: "Tracks", icon: "🧭" },
  { key: "committee_groups", label: "Committee Groups", icon: "👥" },
  { key: "committee_members", label: "Committee Members", icon: "🧑‍💼" },
  { key: "submission_guidelines", label: "Submission Guidelines", icon: "📄" },
  { key: "registration_fees", label: "Registration Fees", icon: "💵" },
  { key: "venues", label: "Venues", icon: "📍" },
  { key: "accommodations", label: "Accommodations", icon: "🏨" },
  { key: "supporting_institutions", label: "Sponsors", icon: "🤝" },
  { key: "privacy_policies", label: "Privacy Policy", icon: "🔒" },
  { key: "terms_of_service", label: "Terms of Service", icon: "📜" },
];

interface AdminShellProps {
  children: React.ReactNode;
  years: { year: number }[];
  currentTab: string;
  currentYear: number;
  activeYear: number;
  searchQuery: string;
}

export function AdminShell({
  children,
  years,
  currentTab,
  currentYear,
  activeYear,
  searchQuery = "",
}: AdminShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [yearOpen, setYearOpen] = useState(false);
  const yearRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const showTopSearch = !HIDE_TOP_SEARCH_FOR.has(currentTab);

  // Close year dropdown on outside click
  useEffect(() => {
    if (!yearOpen) return;
    const onClick = (e: MouseEvent) => {
      if (yearRef.current && !yearRef.current.contains(e.target as Node)) {
        setYearOpen(false);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [yearOpen]);

  const buildHref = (tab: string, year: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", tab);
    params.set("year", String(year));
    params.delete("q"); // reset search when switching tabs/years
    return `${pathname}?${params.toString()}`;
  };

  const switchYear = (year: number) => {
    setYearOpen(false);
    const params = new URLSearchParams(searchParams.toString());
    params.set("year", String(year));
    router.push(`${pathname}?${params.toString()}`);
  };

  const updateSearch = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set("q", value);
    else params.delete("q");
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <ToastProvider>
    <div data-admin className="min-h-screen flex bg-dark text-white">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-40 h-screen w-64 shrink-0 border-r border-white/10 bg-[#070b14] flex flex-col transition-transform duration-200 md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Link
          href={buildHref("overview", currentYear)}
          onClick={() => setSidebarOpen(false)}
          className="px-5 py-4 border-b border-white/10 flex items-center gap-2 hover:bg-white/5 transition-colors"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-secondary flex items-center justify-center font-display font-extrabold text-dark">
            T
          </div>
          <div>
            <p className="font-display font-bold text-sm leading-tight">
              TGenAI Admin
            </p>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">
              Conference Portal
            </p>
          </div>
        </Link>

        <nav className="flex-1 overflow-y-auto py-3">
          {TABS.map((t) => (
            <Link
              key={t.key}
              href={buildHref(t.key, currentYear)}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 mx-2 px-3 py-2 rounded-lg text-sm transition ${
                currentTab === t.key
                  ? "bg-primary-600/20 border border-primary-400/40 text-white"
                  : "text-gray-400 hover:bg-white/5 hover:text-white border border-transparent"
              }`}
            >
              <span className="text-base">{t.icon}</span>
              <span className="truncate">{t.label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-center gap-1.5 w-full text-xs px-3 py-2 rounded-lg border border-white/15 hover:border-white/30 text-gray-300 hover:text-white transition"
          >
            View public site ↗
          </Link>
          <LogoutButton />
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 border-b border-white/10 bg-dark/80 backdrop-blur px-4 sm:px-6 py-3 flex items-center gap-3 flex-wrap">
          {/* Hamburger + title */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300"
              aria-label="Open menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h1 className="font-display text-base sm:text-lg font-bold truncate">
              {TABS.find((t) => t.key === currentTab)?.label ?? "Dashboard"}
            </h1>
          </div>

          {/* Search input */}
          {/* shown only for generic table tabs */}
          <div className="flex-1 min-w-[180px] max-w-md relative">
            <svg
              className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 103.5 10.5a7.5 7.5 0 0013.15 6.15z"
              />
            </svg>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => updateSearch(e.target.value)}
              placeholder="Search in this table..."
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs sm:text-sm text-white placeholder-gray-400 focus:border-secondary/70 focus:outline-none"
            />
          </div>

          {/* Year dropdown (top-right) */}
          <div ref={yearRef} className="relative ml-auto">
            <button
              type="button"
              onClick={() => setYearOpen((v) => !v)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold border border-white/15 bg-white/5 hover:bg-white/10 text-white transition"
            >
              <span>TGenAI {currentYear}</span>
              {currentYear === activeYear && (
                <span className="text-[10px] uppercase px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold tracking-wider">
                  Active
                </span>
              )}
              <svg
                className={`w-3.5 h-3.5 transition-transform ${
                  yearOpen ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {yearOpen && (
              <div className="absolute top-full right-0 mt-2 w-52 rounded-2xl overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.65)] border border-primary-400/30 bg-[#0b1328]/95 backdrop-blur-md z-[60]">
                <div className="px-3 py-2 border-b border-white/10">
                  <p className="text-[10px] uppercase tracking-widest text-primary-300 font-bold">
                    TGenAI Series
                  </p>
                </div>
                <div className="py-1">
                  {years.map((y) => {
                    const active = y.year === currentYear;
                    const isLive = y.year === activeYear;
                    return (
                      <button
                        key={y.year}
                        type="button"
                        onClick={() => switchYear(y.year)}
                        className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium transition-colors ${
                          active
                            ? "bg-primary-600/30 text-white"
                            : "text-gray-300 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-white font-display font-bold">
                            TGenAI
                          </span>
                          <span className="text-primary-300">{y.year}</span>
                          {isLive && (
                            <span className="text-[9px] uppercase px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold tracking-wider">
                              Active
                            </span>
                          )}
                        </span>
                        {active && (
                          <svg
                            className="w-4 h-4 text-secondary"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2.5}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
    </ToastProvider>
  );
}
