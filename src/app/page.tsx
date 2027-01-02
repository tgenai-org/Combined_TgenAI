import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import BackgroundGlow from "@/components/BackgroundGlow";
import Hero from "@/components/Hero";
import Partners from "@/components/Partners";
import About from "@/components/About";
import Deadlines from "@/components/Deadlines";
import Speakers from "@/components/Speakers";
import Tracks from "@/components/Tracks";
import AuthorsRegistration from "@/components/AuthorsRegistration";
import { getConferenceByYear, getConferences } from "@/lib/queries/conferences";
import { getAboutSection, getAboutFeatures } from "@/lib/queries/about";
import { getDeadlines } from "@/lib/queries/deadlines";
import { getSpeakers } from "@/lib/queries/speakers";
import { getTracks } from "@/lib/queries/tracks";
import { getSubmissionGuidelines, getRegistrationFees } from "@/lib/queries/authors";
import { getVenue, getAccommodations, getSupportingInstitutions } from "@/lib/queries/venue";
import { getSelectedYear } from "@/lib/year";
import { formatDateRange } from "@/lib/formatDate";

async function NavbarData() {
  const [conferences, year] = await Promise.all([
    getConferences(),
    getSelectedYear(),
  ]);
  return (
    <Navbar years={conferences.map((c) => c.year)} currentYear={year} />
  );
}

async function HeroData() {
  const year = await getSelectedYear();
  const conference = await getConferenceByYear(year);
  const dates =
    conference?.start_date && conference?.end_date
      ? formatDateRange(conference.start_date, conference.end_date)
      : undefined;
  return (
    <Hero
      year={year}
      dates={dates}
      startDate={conference?.start_date ?? undefined}
      location={conference?.location ?? undefined}
      theme={conference?.theme ?? undefined}
    />
  );
}

async function AboutData() {
  const year = await getSelectedYear();
  const [section, features] = await Promise.all([
    getAboutSection(year),
    getAboutFeatures(year),
  ]);
  return <About section={section} features={features} />;
}

async function DeadlinesData() {
  const year = await getSelectedYear();
  const deadlines = await getDeadlines(year);
  return <Deadlines deadlines={deadlines} />;
}

async function SpeakersData() {
  const year = await getSelectedYear();
  const speakers = await getSpeakers(year);
  return <Speakers speakers={speakers} />;
}

async function TracksData() {
  const year = await getSelectedYear();
  const tracks = await getTracks(year);
  return <Tracks tracks={tracks} />;
}

async function AuthorsData() {
  const year = await getSelectedYear();
  const [submissionGuidelines, fees, venue, accommodations, supportingInstitutions] =
    await Promise.all([
      getSubmissionGuidelines(year),
      getRegistrationFees(year),
      getVenue(year),
      getAccommodations(year),
      getSupportingInstitutions(year),
    ]);

  return (
    <AuthorsRegistration
      submissionGuidelines={submissionGuidelines}
      fees={fees}
      venue={venue}
      accommodations={accommodations}
      supportingInstitutions={supportingInstitutions}
    />
  );
}

function NavbarSkeleton() {
  return <div className="fixed w-full z-50 glass py-4 h-[72px]" />;
}

function HeroSkeleton() {
  return (
    <div className="min-h-[100svh] flex items-center justify-center pt-20">
      <div className="w-full max-w-3xl h-40 glass rounded-3xl animate-pulse" />
    </div>
  );
}

function AboutSkeleton() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="glass rounded-2xl h-64 animate-pulse" />
      </div>
    </section>
  );
}

function DeadlinesSkeleton() {
  return (
    <section className="py-10 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="glass rounded-2xl h-32 animate-pulse" />
          ))}
        </div>
      </div>
    </section>
  );
}

function SpeakersSkeleton() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-7xl mx-auto">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="glass rounded-3xl h-80 animate-pulse" />
          ))}
        </div>
      </div>
    </section>
  );
}

function TracksSkeleton() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="glass rounded-2xl h-44 animate-pulse" />
          ))}
        </div>
      </div>
    </section>
  );
}

function AuthorsSkeleton() {
  return (
    <section className="py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <div className="glass rounded-2xl h-96 animate-pulse" />
          <div className="glass rounded-2xl h-96 animate-pulse" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <div className="glass rounded-2xl h-80 animate-pulse" />
          <div className="glass rounded-2xl h-80 animate-pulse" />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <BackgroundGlow />
      <Suspense fallback={<NavbarSkeleton />}>
        <NavbarData />
      </Suspense>
      <Suspense fallback={<HeroSkeleton />}>
        <HeroData />
      </Suspense>
      <Partners />
      <main className="relative z-10" data-public>
        <Suspense fallback={<AboutSkeleton />}>
          <AboutData />
        </Suspense>
        <Suspense fallback={<DeadlinesSkeleton />}>
          <DeadlinesData />
        </Suspense>
        <Suspense fallback={<SpeakersSkeleton />}>
          <SpeakersData />
        </Suspense>
        <Suspense fallback={<TracksSkeleton />}>
          <TracksData />
        </Suspense>
        <Suspense fallback={<AuthorsSkeleton />}>
          <AuthorsData />
        </Suspense>
      </main>
      <Suspense fallback={<div className="h-40" />}>
        <Footer />
      </Suspense>
    </>
  );
}
