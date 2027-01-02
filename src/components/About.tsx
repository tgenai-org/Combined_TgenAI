export interface AboutSectionProp {
  heading: string;
  heading_highlight: string;
  intro: string;
  badge: string;
  subheading: string;
  description: string;
}

export interface AboutFeatureProp {
  title: string;
  description: string;
  icon_path: string;
}

export default function About({
  section,
  features = [],
}: {
  section?: AboutSectionProp | null;
  features?: AboutFeatureProp[];
}) {
  if (!section) return null;

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-16">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-5 sm:mb-6">
            {section.heading}{" "}
            <span className="text-primary-400">{section.heading_highlight}</span>
          </h2>
          <p className="text-base sm:text-lg text-[var(--color-fg-muted)] leading-relaxed mb-6 sm:mb-8">
            {section.intro}
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-10">
            <span className="inline-block px-3 sm:px-4 py-1.5 rounded-full bg-primary-500/15 border border-primary-500/30 text-primary-300 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-4">
              {section.badge}
            </span>
            <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-[var(--color-fg)]">
              {section.subheading}
            </h3>
            <p className="text-[var(--color-fg-muted)] mt-3 sm:mt-4 max-w-3xl mx-auto text-sm sm:text-base">
              {section.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="glass glass-hover p-6 sm:p-7 rounded-2xl flex flex-col"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary-500/20 flex items-center justify-center mb-4 sm:mb-5 flex-shrink-0">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-primary-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={f.icon_path}
                    />
                  </svg>
                </div>
                <h4 className="font-display text-base sm:text-lg font-bold text-[var(--color-fg)] mb-2">
                  {f.title}
                </h4>
                <p className="text-[var(--color-fg-muted)] text-xs sm:text-sm leading-relaxed">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
