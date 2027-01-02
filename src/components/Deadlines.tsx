export interface DeadlineProp {
  deadline_date: string; // "YYYY-MM-DD"
  previous_deadline_date?: string | null; // "YYYY-MM-DD"
  label: string;
  highlight?: boolean;
}

function formatDeadline(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function Deadlines({
  deadlines = [],
}: {
  deadlines?: DeadlineProp[];
}) {
  return (
    <section className="py-10 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-12 text-center">
          Important Deadlines
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {deadlines.map((d, idx) => {
            const hasPrevious =
              d.previous_deadline_date &&
              d.previous_deadline_date !== d.deadline_date;

            return (
              <div
                key={`${d.label}-${idx}`}
                className={`glass glass-hover p-5 sm:p-6 rounded-2xl text-center flex flex-col items-center justify-center ${
                  d.highlight ? "border-primary-500/30" : ""
                }`}
              >
                <div className="flex flex-col items-center mb-1.5 sm:mb-2">
                  <span className="text-primary-400 font-bold text-lg sm:text-xl">
                    {formatDeadline(d.deadline_date)}
                  </span>

                  {hasPrevious && (
                    <span className="text-[var(--color-fg-muted)] text-xs sm:text-sm line-through decoration-red-400/80 decoration-2 mt-1">
                      {formatDeadline(d.previous_deadline_date!)}
                    </span>
                  )}
                </div>

                <span className="text-[var(--color-fg-muted)] text-sm sm:text-base">
                  {d.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
