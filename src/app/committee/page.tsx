import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import BackgroundGlow from "@/components/BackgroundGlow";
import CommitteeClient from "@/components/CommitteeClient";
import { getCommitteeGroups } from "@/lib/queries/committee";
import { getConferences } from "@/lib/queries/conferences";
import { getSelectedYear } from "@/lib/year";

export const instant = false;

export const metadata: Metadata = {
  title: "Committee — TGen AI 2027",
  description:
    "Organizing committee and technical committees for the International Conference on Generative AI 2027.",
};

async function NavbarData() {
  const [conferences, year] = await Promise.all([
    getConferences(),
    getSelectedYear(),
  ]);
  return <Navbar years={conferences.map((c) => c.year)} currentYear={year} />;
}

async function CommitteeData() {
  const year = await getSelectedYear();
  const groups = await getCommitteeGroups(year);
  return <CommitteeClient groups={groups} />;
}

function NavbarSkeleton() {
  return <div className="fixed w-full z-50 glass py-4 h-[72px]" />;
}

function CommitteeSkeleton() {
  return (
    <main className="relative z-10 py-10 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="glass p-5 sm:p-8 rounded-3xl h-64 animate-pulse"
            />
          ))}
        </div>
      </div>
    </main>
  );
}

export default async function CommitteePage() {
  await connection();
  const year = await getSelectedYear();
  const groups = await getCommitteeGroups(year);
  const totalGroups = groups.length;
  const totalMembers = groups.reduce((s, g) => s + (g.members?.length ?? 0), 0);

  return (
    <>
      <BackgroundGlow />
      <Suspense fallback={<NavbarSkeleton />}>
        <NavbarData />
      </Suspense>

      {/* HERO SECTION */}
      <section className="relative pt-24 sm:pt-28 pb-10 bg-[#f4f8fd]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="rounded-3xl border border-blue-200 bg-[#f1f5f9] shadow-sm p-6 sm:p-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-wide bg-blue-50 border border-blue-200 text-blue-800 shadow-sm mb-5">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              TGen AI {year} Organizing Boards
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4 sm:mb-6 leading-tight text-slate-900">
              Our <span className="text-gradient">Committee</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-3xl mx-auto mb-6 sm:mb-8 font-light">
              Meet the global network of researchers, chairs, and technical
              experts leading our program and steering the future of Generative
              AI in healthcare.
            </p>

            <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-200 shadow-sm">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-800">
                <span className="text-slate-500 font-normal">Committees</span>
                <strong className="font-display text-sm">{totalGroups}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-800">
                <span className="text-slate-500 font-normal">Members</span>
                <strong className="font-display text-sm">{totalMembers}</strong>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* COMMITTEE GRID */}
      <Suspense fallback={<CommitteeSkeleton />}>
        <CommitteeData />
      </Suspense>

      <SiteFooter />
    </>
  );
}
