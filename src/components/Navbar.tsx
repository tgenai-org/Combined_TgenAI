"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import AnimatedLogo from "./AnimatedLogo";
import { setYearAction } from "@/app/actions/year";
import { ThemeToggle } from "@/components/ThemeToggle";
import { PAPER_SUBMISSION_URL } from "@/lib/links";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#tracks", label: "Tracks" },
  { href: "/#speakers", label: "Speakers" },
  { href: "/committee", label: "Committee" },
  { href: "/#authors", label: "For Authors" },
];

export default function Navbar({
  years,
  currentYear,
}: {
  years: number[];
  currentYear: number;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [yearOpen, setYearOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!yearOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setYearOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [yearOpen]);

  const handleYearChange = (year: number) => {
    setYearOpen(false);
    setOpen(false);
    if (year === currentYear) return;
    startTransition(() => {
      setYearAction(year);
    });
  };

  return (
    <nav
      className={`fixed w-full z-50 glass border-b-0 border-white/5 py-3 md:py-4 transition-all duration-300 ${
        scrolled ? "bg-[var(--color-bg)]/80" : ""
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 flex justify-between items-center gap-3">
        {/* Brand */}
        <Link href="/" className="flex items-center space-x-2 group shrink-0 whitespace-nowrap">
          <AnimatedLogo
            size={36}
            className="text-primary-400 transition-transform duration-500 group-hover:scale-110 md:w-[42px] md:h-[42px]"
          />
          <span className="font-display font-extrabold text-lg sm:text-xl md:text-2xl xl:text-3xl tracking-tight">
            <span className="text-[var(--color-fg)]">TGen</span>
            <span className="bg-gradient-to-r from-primary-400 via-secondary to-primary-400 bg-clip-text text-transparent">
              AI
            </span>
            <span className="ml-1 text-primary-300">{currentYear}</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-4 xl:space-x-6 text-sm xl:text-base font-medium whitespace-nowrap">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] transition-colors"
            >
              {link.label}
            </Link>
          ))}

          {/* Year Dropdown — trigger shows selected year */}
          <ThemeToggle />
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              disabled={pending}
              onClick={(e) => {
                e.stopPropagation();
                setYearOpen((v) => !v);
              }}
              className={`flex items-center gap-1.5 text-sm xl:text-base font-semibold tracking-wide transition-colors px-2 py-1.5 rounded-lg hover:bg-white/5 ${
                yearOpen ? "text-[var(--color-fg)]" : "text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]"
              }`}
              aria-haspopup="listbox"
              aria-expanded={yearOpen}
            >
              <span>TGenAI {currentYear}</span>
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${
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
              <div
                className="absolute top-full right-0 mt-2 w-52 rounded-2xl overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.65)] border border-primary-400/30 bg-[#0b1328]/95 backdrop-blur-md z-[60]"
                role="listbox"
              >
                <div className="px-4 py-2 border-b border-[var(--color-border)]">
                  <p className="text-[10px] uppercase tracking-widest text-primary-300 font-bold">
                    TGenAI Series
                  </p>
                </div>

                <div className="py-1">
                  {years.map((y) => {
                    const active = y === currentYear;
                    return (
                      <button
                        key={y}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleYearChange(y);
                        }}
                        className={`w-full flex items-center justify-between px-4 py-2.5 text-sm font-medium transition-colors ${
                          active
                            ? "bg-primary-600/30 text-[var(--color-fg)]"
                            : "text-[var(--color-fg-muted)] hover:bg-white/10 hover:text-[var(--color-fg)]"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-[var(--color-fg)] font-display font-bold">TGenAI</span>
                          <span className="text-primary-300">{y}</span>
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

          <a
            href={PAPER_SUBMISSION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary-600 hover:bg-primary-500 text-[var(--color-fg)] px-4 xl:px-5 py-2 rounded-full text-sm xl:text-base transition-all shadow-[0_0_18px_rgba(37,99,235,0.55)] hover:shadow-[0_0_28px_rgba(37,99,235,0.75)] font-semibold"
          >
            Submit Paper
          </a>
          <Link
            href="/#registration"
            className="text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] border border-white/20 hover:border-white/40 px-4 xl:px-5 py-2 rounded-full text-sm xl:text-base transition-all"
          >
            Register Now
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 rounded-lg text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] hover:bg-white/10 transition-colors"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden mt-3">
          <div className="container mx-auto px-4 sm:px-6 pb-4 flex flex-col space-y-1 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-lg text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] hover:bg-white/10 transition-colors"
              >
                {link.label}
              </Link>
            ))}

            <div className="px-3 py-2.5 text-[var(--color-fg-muted)] border-t border-[var(--color-border)] mt-2 pt-3">
              <p className="text-[11px] uppercase tracking-widest text-primary-300 font-bold mb-2">
                TGenAI Series
              </p>
              <div className="flex flex-wrap gap-2">
                {years.map((y) => (
                  <button
                    key={y}
                    type="button"
                    disabled={pending}
                    onClick={() => handleYearChange(y)}
                    className={`px-2.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      y === currentYear
                        ? "bg-primary-600 text-[var(--color-fg)] shadow-[0_0_12px_rgba(37,99,235,0.6)]"
                        : "bg-white/5 text-[var(--color-fg-muted)] hover:bg-white/10 hover:text-[var(--color-fg)] border border-[var(--color-border)]"
                    }`}
                  >
                    TGenAI {y}
                  </button>
                ))}
              </div>
            </div>

            <a
              href={PAPER_SUBMISSION_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 text-center bg-primary-600 hover:bg-primary-500 text-[var(--color-fg)] px-5 py-2.5 rounded-full font-semibold shadow-[0_0_15px_rgba(37,99,235,0.5)]"
            >
              Submit Paper
            </a>
            <Link
              href="/#registration"
              onClick={() => setOpen(false)}
              className="text-center text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] border border-white/20 hover:border-white/40 px-5 py-2.5 rounded-full"
            >
              Register Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
