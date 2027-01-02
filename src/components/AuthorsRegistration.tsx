import { PAPER_SUBMISSION_URL } from "@/lib/links";

export interface SubmissionGuidelineProp {
  num: string;
  label: string;
  text: string;
}

export interface RegistrationFeeProp {
  category: string;
  early_bird: string;
  regular: string;
}

export interface VenueProp {
  name: string;
  address: string;
  map_embed_url: string;
  map_link_url: string;
}

export interface AccommodationProp {
  name: string;
  info: string;
  map_url: string;
  website_url: string;
}

export interface SupportingInstitutionProp {
  badge: string;
  heading: string;
  name: string;
  location: string;
  logo_path: string;
}

export default function AuthorsRegistration({
  year,
  submissionGuidelines = [],
  fees = [],
  venue,
  accommodations = [],
  supportingInstitutions = [],
}: {
  year?: number;
  submissionGuidelines?: SubmissionGuidelineProp[];
  fees?: RegistrationFeeProp[];
  venue?: VenueProp | null;
  accommodations?: AccommodationProp[];
  supportingInstitutions?: SupportingInstitutionProp[];
}) {
  const [host, ...partners] = supportingInstitutions;

  return (
    <section
      id="authors"
      className="relative py-12 sm:py-16 bg-slate-50 border-t border-slate-200 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 space-y-10 sm:space-y-14">
        {/* ===== PART 1: Authors + Registration ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* LEFT: Information for Authors — royal blue gradient */}
          <div
            className="relative overflow-hidden rounded-2xl p-6 sm:p-7 text-white h-full flex flex-col justify-between border border-blue-400/30 shadow-[0_20px_60px_rgba(15,45,95,0.45)]"
            style={{
              background:
                "linear-gradient(135deg, #0a2540 0%, #0f3d6e 35%, #1e5aa8 100%)",
            }}
          >
            <div className="pointer-events-none absolute -right-20 -top-10 w-72 h-72 rounded-full bg-cyan-400/20 blur-3xl" />
            <div className="relative z-10">
              <h2 className="font-display text-xl sm:text-2xl font-bold mb-4 flex items-center gap-2.5 text-white">
                <span className="w-8 h-8 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                  📖
                </span>
                Information for Authors
              </h2>

              <div className="space-y-4 text-blue-50">
                <p className="leading-relaxed text-xs sm:text-sm text-blue-50/95">
                  We invite original, unpublished research papers relevant to the
                  conference tracks. Submissions must not be concurrently under
                  review elsewhere.{" "}
                  <strong className="text-white">
                    The experiments must be reproducible.
                  </strong>{" "}
                  Codes and datasets need to be available in public repositories.
                  If they are copyrighted, they must be mentioned accordingly.
                </p>

                <div>
                  <h3 className="font-display text-sm sm:text-base font-bold text-white mb-2">
                    Paper Submission Information:
                  </h3>
                  <div className="space-y-2">
                    {submissionGuidelines.map((g) => (
                      <div
                        key={g.num}
                        className="flex items-start p-2.5 rounded-xl bg-white/10 border border-white/15 hover:bg-white/15 transition-colors"
                      >
                        <span className="flex items-center justify-center font-bold rounded-lg w-6 h-6 mr-2.5 shrink-0 text-xs bg-cyan-400/30 text-cyan-100">
                          {g.num}
                        </span>
                        <div className="text-xs sm:text-sm text-blue-50">
                          <strong className="block mb-0.5 text-white">
                            {g.label}:
                          </strong>
                          {g.text}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-lg p-3 bg-white/10 border border-white/20 flex items-center space-x-2.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-300 animate-pulse shrink-0" />
                  <span className="text-xs sm:text-sm font-medium text-blue-50">
                    Submit your paper via{" "}
                    <a
                      href={PAPER_SUBMISSION_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-300 hover:underline font-semibold"
                    >
                      Microsoft CMT
                    </a>
                    .
                  </span>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-4 mt-4 border-t border-white/15">
              <h3 className="font-display text-sm sm:text-base font-bold text-white mb-1.5">
                Paper Format
              </h3>
              <p className="text-xs sm:text-sm mb-3 text-blue-50/95">
                All paper submissions{" "}
                <strong className="text-white">MUST</strong> follow Springer LNCS
                Proceedings format. Read the official{" "}
                <a
                  href="https://www.springer.com/us/computer-science/lncs/conference-proceedings-guidelines"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-300 hover:underline font-semibold"
                >
                  Springer LNCS Guidelines
                </a>
                .
              </p>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href="/downloads/Author-template-Springer-LNCS.dotm"
                  className="flex-1 inline-flex items-center justify-center px-4 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-400 hover:to-cyan-400 text-white rounded-full text-xs font-semibold shadow-[0_8px_24px_rgba(37,99,235,0.5)] transition-all"
                >
                  Word Template
                </a>
                <a
                  href="https://www.overleaf.com/latex/templates/springer-lecture-notes-in-computer-science/kzwwpvhwnvfj"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center px-4 py-2.5 bg-white/15 hover:bg-white/25 border border-white/30 text-white rounded-full text-xs font-semibold transition-all"
                >
                  Overleaf Template
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: Registration Fees — same blue panel */}
          <div
            id="registration"
            className="relative overflow-hidden rounded-2xl p-6 sm:p-7 text-white h-full flex flex-col justify-between border border-blue-400/30 shadow-[0_20px_60px_rgba(15,45,95,0.45)]"
            style={{
              background:
                "linear-gradient(135deg, #0a2540 0%, #0f3d6e 40%, #1e5aa8 100%)",
            }}
          >
            <div className="pointer-events-none absolute -right-20 -top-10 w-72 h-72 rounded-full bg-cyan-400/20 blur-3xl" />
            <div className="relative z-10">
              <h2 className="font-display text-xl sm:text-2xl font-bold mb-4 flex items-center gap-2.5 text-white">
                <span className="w-8 h-8 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                  💳
                </span>
                Registration Fees
              </h2>

              <div className="rounded-xl overflow-x-auto border border-white/15 mb-4 bg-white/5">
                <table className="w-full text-left border-collapse min-w-[400px]">
                  <thead>
                    <tr className="bg-white/15 border-b border-white/20">
                      <th className="p-3 font-semibold text-white text-xs sm:text-sm">
                        Category
                      </th>
                      <th className="p-3 font-semibold text-cyan-300 text-xs sm:text-sm">
                        Early Bird (By March 31)
                      </th>
                      <th className="p-3 font-semibold text-blue-100 text-xs sm:text-sm">
                        Regular
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {fees.map((f) => (
                      <tr
                        key={f.category}
                        className="hover:bg-white/10 transition-colors"
                      >
                        <td className="p-3 text-blue-50 text-xs sm:text-sm font-medium">
                          {f.category}
                        </td>
                        <td className="p-3 text-cyan-300 font-bold text-xs sm:text-sm">
                          {f.early_bird}
                        </td>
                        <td className="p-3 text-white text-xs sm:text-sm">
                          {f.regular}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="rounded-lg p-3 bg-white/10 border border-white/20 flex items-start sm:items-center space-x-2.5 text-xs sm:text-sm">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-400/30 flex items-center justify-center text-cyan-100">
                  ℹ
                </div>
                <div className="text-blue-50">
                  <strong className="text-white">Notice:</strong> The online
                  registration link and payment portal will be opened soon.
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-4 mt-4 border-t border-white/15">
              <h4 className="font-display text-[11px] font-bold uppercase tracking-wider text-cyan-300 mb-1">
                Questions &amp; Suggestions?
              </h4>
              <p className="text-xs text-blue-100/90 leading-relaxed">
                Concerning paper submissions, conference registrations, or program
                inquiries, please contact{" "}
                <a
                  href="/contact-us"
                  className="text-cyan-300 hover:underline font-semibold"
                >
                  TGenAI chairs
                </a>
                .
              </p>
            </div>
          </div>
        </div>

        {/* ===== PART 2: Venue + Accommodation ===== */}
        {(venue || accommodations.length > 0) && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {venue && (
              <div
                id="venue"
                className="rounded-2xl bg-white border border-blue-200 shadow-sm p-5 sm:p-6 flex flex-col"
              >
                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">Conference Venue
                </h3>
                <p className="text-cyan-700 font-semibold text-sm mt-1">
                  {venue.name}
                </p>
                <p className="text-slate-600 text-xs sm:text-sm mt-2 mb-4 leading-relaxed">
                  {venue.address}
                </p>

                <div
                  className="rounded-xl overflow-hidden border border-blue-200 shadow-md bg-white mb-3"
                  style={{ minHeight: 220 }}
                >
                  <iframe
                    title="TGenAI Conference Venue"
                    src={venue.map_embed_url}
                    className="w-full h-full border-0"
                    style={{ minHeight: 220 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>

                <a
                  href={venue.map_link_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 text-xs sm:text-sm font-semibold shadow-[0_4px_14px_rgba(37,99,235,0.4)] transition-all"
                >
                  Open in Google Maps
                </a>
              </div>
            )}

            {accommodations.length > 0 && (
              <div
                id="accommodation"
                className="rounded-2xl bg-white border border-blue-200 shadow-sm p-5 sm:p-6 flex flex-col"
              >
                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">Accommodation
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm mb-3">Suggested hotels near venue (drive time varies by traffic).
                </p>

                <div className="space-y-2.5 flex-1">
                  {accommodations.map((h) => (
                    <div
                      key={h.name}
                      className="rounded-xl p-3 bg-slate-50 border border-blue-100 hover:bg-slate-100 transition-all flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <h4 className="font-display font-bold text-slate-900 text-[13px] leading-snug">
                          {h.name}
                        </h4>
                        <p className="text-slate-600 text-[11px] mt-0.5 leading-snug">
                          {h.info}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={h.map_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 rounded-md bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-semibold transition-colors"
                        >
                          Map
                        </a>
                        <a
                          href={h.website_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 rounded-md bg-slate-200 hover:bg-slate-300 text-slate-800 text-[11px] font-semibold transition-colors"
                        >
                          Website
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-center text-slate-500 text-[10px] mt-3">
                  Participants book accommodation independently.
                </p>
              </div>
            )}
          </div>
        )}

        {/* ===== PART 3: Sponsors ===== */}
        {supportingInstitutions.length > 0 && (
          <div className="pt-8 border-t border-slate-200">
            <div className="text-center mb-6">
              <p className="text-[10px] uppercase tracking-[0.25em] text-blue-700 font-bold mb-1">
                Sponsors &amp; Partners
              </p>
              <h3 className="font-display text-2xl font-bold text-gradient">
                Supporting TGenAI {year ?? ""}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {host && (
                <div className="rounded-xl bg-white border border-blue-200 shadow-sm p-4 relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400" />
                  <p className="text-[10px] font-bold text-blue-700 uppercase tracking-widest mb-3">
                    {host.badge}
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="bg-white rounded-lg p-2 shadow-md flex items-center justify-center shrink-0">
                      {host.logo_path ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={host.logo_path}
                          alt={host.name}
                          className="h-10 w-auto object-contain"
                        />
                      ) : (
                        <span className="font-display text-[10px] text-slate-500">
                          LOGO
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-display text-sm font-extrabold text-slate-900 leading-tight truncate">
                        {host.name}
                      </h4>
                      <p className="text-blue-700 text-xs font-semibold mt-0.5 truncate">
                        {host.location}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="rounded-xl bg-white border border-blue-200 shadow-sm p-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400" />
                <p className="text-[10px] font-bold text-blue-700 uppercase tracking-widest mb-3">
                  Supported By
                </p>
                <div className="flex items-center gap-3">
                  <div className="bg-white rounded-lg p-2 shadow-md flex items-center justify-center shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/springer.png"
                      alt="Springer"
                      className="h-8 w-auto object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-display text-sm font-extrabold text-slate-900 leading-tight truncate">
                      Springer Nature
                    </h4>
                    <p className="text-blue-700 text-xs font-semibold mt-0.5 truncate">
                      LNCS Proceedings Publisher
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {partners.length > 0 && (
              <>
                <p className="text-center text-[10px] uppercase tracking-[0.2em] text-slate-600 font-semibold mb-3 mt-8">
                  In Partnership With
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
                  {partners.map((s, i) => (
                    <div
                      key={s.name + "-" + i}
                      className="rounded-xl border border-blue-400/30 hover:border-blue-400/60 shadow-[0_8px_30px_rgba(15,45,95,0.25)] p-3 flex flex-col text-white" style={{ background: "linear-gradient(135deg, #0a2540 0%, #0f3d6e 40%, #1e5aa8 100%)" }}
                    >
                      <span className="text-[9px] font-bold text-blue-700 uppercase tracking-widest mb-2">
                        {s.badge}
                      </span>
                      <div className="bg-white rounded-lg p-2 shadow-md flex items-center justify-center h-14 mb-2">
                        {s.logo_path ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={s.logo_path}
                            alt={s.name}
                            className="max-h-full max-w-full object-contain"
                          />
                        ) : (
                          <span className="font-display text-[10px] text-slate-500 text-center px-1">
                            {s.name}
                          </span>
                        )}
                      </div>
                      <p className="font-display text-xs font-bold text-slate-900 text-center leading-tight">
                        {s.name}
                      </p>
                      <p className="text-slate-600 text-[10px] text-center mt-0.5">
                        {s.location}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
