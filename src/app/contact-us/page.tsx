import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import BackgroundGlow from "@/components/BackgroundGlow";
import { getConferences } from "@/lib/queries/conferences";
import { getSelectedYear } from "@/lib/year";

export const metadata: Metadata = {
  title: "Contact Us — TGen AI 2027",
  description:
    "Contact information for the International Conference on Generative AI 2027.",
};

async function NavbarData() {
  const [conferences, year] = await Promise.all([
    getConferences(),
    getSelectedYear(),
  ]);
  return (
    <Navbar
      years={conferences.map((c) => c.year)}
      currentYear={year}
    />
  );
}

async function YearBadge() {
  const year = await getSelectedYear();
  return (
    <div className="inline-flex flex-wrap justify-center items-center gap-2 glass px-4 py-2 rounded-full mb-6 sm:mb-8 text-xs sm:text-sm font-medium text-primary-200 border border-primary-500/30">
      <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
      <span>Contact the Organizing Committee • TGen AI {year}</span>
    </div>
  );
}

function NavbarSkeleton() {
  return <div className="fixed w-full z-50 glass py-4 h-[72px]" />;
}

function BadgeSkeleton() {
  return (
    <div className="inline-block h-8 w-72 glass rounded-full animate-pulse mb-6 sm:mb-8" />
  );
}

export default function ContactPage() {
  return (
    <>
      <BackgroundGlow />
      <Suspense fallback={<NavbarSkeleton />}>
        <NavbarData />
      </Suspense>
      <header className="relative min-h-[70vh] sm:min-h-screen flex items-center justify-center pt-24 sm:pt-28">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/hero_bg.png"
            alt="Background"
            className="w-full h-full object-cover opacity-20 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/80 to-dark" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10 text-center animate-fade-in-up">
          <Suspense fallback={<BadgeSkeleton />}>
            <YearBadge />
          </Suspense>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4 sm:mb-6 leading-tight">
            Contact Us
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-[var(--color-fg-muted)] max-w-3xl mx-auto mb-6 sm:mb-10 font-light">
            Reach out with questions about registration, speaking, sponsorship,
            or paper submissions.
          </p>
        </div>
      </header>
      <main className="relative z-10 py-14 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="glass p-6 sm:p-10 rounded-3xl">
            <div className="grid gap-6 sm:gap-10 sm:grid-cols-2">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
                  Email
                </h2>
                <a
                  href="mailto:saef@aiub.edu"
                  className="text-primary-300 hover:underline text-sm sm:text-base break-all"
                >
                  saef@aiub.edu
                </a>
              </div>
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
                  Phone
                </h2>
                <a
                  href="tel:+88015111456106"
                  className="text-primary-300 hover:underline text-sm sm:text-base"
                >
                  +88015111456106
                </a>
              </div>
            </div>
            <section className="mt-8 sm:mt-10">
              <h2 className="font-display text-2xl sm:text-4xl font-bold mb-3 sm:mb-4">
                How Can We Help?
              </h2>
              <p className="text-[var(--color-fg-muted)] leading-relaxed text-sm sm:text-base">
                For questions about speakers, submissions, sponsorship, or
                attendance, get in touch and our team will respond within 1-2
                business days.
              </p>
            </section>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
