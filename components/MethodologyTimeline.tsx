import { IMPLEMENTATION_STAGES, SOLUTION_PATHS } from "@/lib/site";
import Reveal from "@/components/Reveal";

/**
 * The implementation methodology: the two solution paths, then the five-stage
 * timeline (vertical on small screens, horizontal from lg). Shared by the home
 * and About pages so the two never describe the process differently.
 *
 * Sits on the tinted `bg-ink-50` band: the step circles use a matching ring.
 */
export default function MethodologyTimeline() {
  return (
    <>
      {/* The two solution paths the Recommend stage chooses between */}
      <Reveal delay={120} className="mx-auto mt-10 max-w-3xl">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-ink-500 dark:text-ink-400">
          Two solution paths
        </p>
        <div className="relative mt-4 grid gap-4 sm:grid-cols-2 sm:gap-6">
          {SOLUTION_PATHS.map((path, index) => (
            <div
              key={path.title}
              className="flex items-start gap-4 rounded-2xl border border-ink-200 bg-white p-5 dark:border-ink-800 dark:bg-ink-900/60"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-600 dark:bg-accent-950/50 dark:text-accent-400">
                {index === 0 ? (
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="12" rx="2" />
                    <path d="M8 20h8M12 16v4" />
                  </svg>
                ) : (
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" />
                  </svg>
                )}
              </span>
              <span>
                <span className="block font-bold text-ink-900 dark:text-white">{path.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                  {path.detail}
                </span>
              </span>
            </div>
          ))}
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 hidden h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ink-200 bg-ink-50 text-xs font-bold uppercase text-ink-500 sm:inline-flex dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300"
          >
            or
          </span>
        </div>
      </Reveal>

      {/* Five-stage timeline: vertical on small screens, horizontal from lg */}
      <ol className="mt-14 grid gap-8 lg:mt-16 lg:grid-cols-5 lg:gap-6">
        {IMPLEMENTATION_STAGES.map((stage, index) => (
          <Reveal as="li" key={stage.title} delay={index * 90} className="group relative flex gap-5 lg:flex-col lg:gap-0">
            {index < IMPLEMENTATION_STAGES.length - 1 ? (
              <span
                aria-hidden="true"
                className="absolute -bottom-8 left-[21px] top-12 w-0.5 bg-gradient-to-b from-accent-400 to-ink-200 lg:-right-6 lg:bottom-auto lg:left-14 lg:top-[21px] lg:h-0.5 lg:w-auto lg:bg-gradient-to-r dark:to-ink-700"
              />
            ) : null}
            <span className="relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-900 text-sm font-bold text-white ring-4 ring-ink-50 transition-colors duration-300 group-hover:bg-accent-500 dark:bg-brand-600 dark:ring-ink-900">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="flex min-w-0 flex-1 flex-col lg:mt-6">
              <h3 className="text-lg font-bold text-ink-900 dark:text-white">{stage.title}</h3>
              <p className="mb-4 mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300">{stage.detail}</p>
              <p className="mt-auto rounded-xl border border-ink-200 bg-white px-3.5 py-2.5 text-sm dark:border-ink-800 dark:bg-ink-900/60">
                <span className="block text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-accent-700 dark:text-accent-400">
                  Deliverable
                </span>
                <span className="mt-0.5 block font-semibold leading-snug text-ink-900 dark:text-white">
                  {stage.deliverable}
                </span>
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </>
  );
}
