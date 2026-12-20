import Link from "next/link";
import type { Metadata } from "next";
import { INDUSTRIES, PROOF_POINTS, SITE } from "@/lib/site";
import { getProduct, type ProductSlug } from "@/lib/products";
import { getService, type ServiceSlug } from "@/lib/services";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import CatalogIcon from "@/components/CatalogIcon";
import MethodologyTimeline from "@/components/MethodologyTimeline";

export const metadata: Metadata = pageMetadata({
  title: "About — Who We Are and How We Work",
  description:
    "Who we are and how we work. GaMatech Systems builds the POS, ERP, payroll, service desk and CRM systems SMEs run on, from the Philippines for clients worldwide.",
  path: "/about",
  keywords: ["about GaMatech Systems", "SME software company", "SME technology partner", "business systems for SMEs"],
});

const PRINCIPLES = [
  {
    title: "We quote a fixed price, then hold it",
    detail:
      "Open-ended hourly billing transfers all the risk to you. We run a paid discovery sprint, produce a written scope, and quote a number we stand behind. If we underestimate, that is our problem to absorb.",
  },
  {
    title: "You own everything",
    detail:
      "Code in your repository, infrastructure in your name, documentation written for a developer who has never met us. Lock-in is a business model we have chosen not to have.",
  },
  {
    title: "We will tell you not to build",
    detail:
      "If one of our products fits, we will not quote you for custom software. If nothing we make fits, we will say that too and point you at whoever does. It is the cheapest reputation we can buy.",
  },
  {
    title: "Security is not a phase",
    detail:
      "Parameterised queries, hashed credentials, server-side authorisation, rate-limited logins, audited dependencies and a content security policy — on every project, from the first commit, not after an incident.",
  },
  {
    title: "Working software every two weeks",
    detail:
      "You see progress on a real URL every fortnight. No six-month silence followed by a reveal that misses the point.",
  },
  {
    title: "Plain language, always",
    detail:
      "If we cannot explain a technical decision in terms of what it costs you or earns you, we have not understood it well enough to charge you for it.",
  },
];

/** How the products and services group around a business's needs. */
const SOLUTION_AREAS: {
  title: string;
  detail: string;
  products: ProductSlug[];
  services: ServiceSlug[];
}[] = [
  {
    title: "Business operations",
    detail: "Sales, stock, accounting and people: the systems the day runs on.",
    products: ["restaurant-suite", "retail-suite", "erp", "payroll-hris"],
    services: [],
  },
  {
    title: "Business management",
    detail: "Service requests, the sales pipeline and the software your workflow needs.",
    products: ["triage", "crm"],
    services: ["software-development"],
  },
  {
    title: "Digital presence",
    detail: "Websites, online stores and the infrastructure behind them.",
    products: [],
    services: ["web-services", "ecommerce-growth"],
  },
  {
    title: "Business growth",
    detail: "Search, paid ads and analytics that turn your data into decisions.",
    products: [],
    services: ["seo", "google-ads", "ai-analytics"],
  },
];

/**
 * Published case studies. Empty until real, client-approved projects are
 * written up. While it is empty, preview deployments show placeholder cards
 * so the layout can be reviewed; production hides the section entirely.
 */
const CASE_STUDIES: {
  industry: string;
  challenge: string;
  solution: string;
  outcome: string;
}[] = [];

const CASE_STUDY_PLACEHOLDERS = [
  "Restaurant operations",
  "ERP implementation",
  "Business automation",
];

const SHOW_CASE_STUDY_PLACEHOLDERS = process.env.VERCEL_ENV !== "production";

const ARROW = (
  <svg className="h-4 w-4 shrink-0 text-accent-500 transition-transform duration-300 group-hover:translate-x-0.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d="M3 10a1 1 0 0 1 1-1h9.6l-3.3-3.3a1 1 0 0 1 1.4-1.4l5 5a1 1 0 0 1 0 1.4l-5 5a1 1 0 0 1-1.4-1.4L13.6 11H4a1 1 0 0 1-1-1Z" clipRule="evenodd" />
  </svg>
);

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${SITE.name}`,
    url: `${SITE.url}/about`,
    description: SITE.description,
    mainEntity: { "@id": `${SITE.url}/#organization` },
  };

  const showCaseStudies = CASE_STUDIES.length > 0 || SHOW_CASE_STUDY_PLACEHOLDERS;

  return (
    <>
      <JsonLd
        data={[
          aboutSchema,
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />

      {/* 1. Hero */}
      <section className="relative overflow-hidden py-16 sm:py-24">
        <div aria-hidden="true" className="parallax-bg pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-brand-50 to-white dark:from-brand-950 dark:to-ink-950" />
        </div>

        <div className="container-page">
          <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "About" }]} />

          <Reveal className="mt-8 max-w-3xl">
            <span className="eyebrow">About us · Business technology solutions partner</span>
            <h1 className="h1 mt-5">
              A product company built for the way SMEs actually buy software
            </h1>
            <p className="lede mt-6">
              Enterprise vendors want a procurement committee. Freelance marketplaces want you
              to manage the project yourself. Neither fits a 40-person distributor in Quezon City
              whose month-end close takes a week. That gap is what GaMatech Systems exists to
              fill.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. What we do */}
      <section aria-labelledby="what-heading" className="pb-20">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <span className="eyebrow">What we do</span>
              <h2 id="what-heading" className="h2 mt-5">
                Six core systems, and the services around them
              </h2>
              <div className="mt-6 space-y-5 prose-body">
                <p>
                  We build and maintain six systems a growing business runs on: the Restaurant
                  and Retail Suites at the till, an ERP behind them, Payroll &amp; HRIS for the
                  team, Triage for service requests and a CRM for the pipeline. Around those sit
                  six services: websites and infrastructure, custom software, AI analytics and
                  training, Google Ads, SEO and e-commerce growth.
                </p>
                <p>
                  Most of our clients arrive with the same symptom: the business has outgrown its
                  spreadsheets, and the software that was supposed to replace them only fits
                  two-thirds of the workflow. The remaining third is where the margin leaks:
                  double entry, manual reconciliation, follow-ups that depend on somebody
                  remembering.
                </p>
                <p>
                  We start by measuring that leak rather than guessing at it. A paid discovery
                  sprint maps the real workflow, puts hours and peso figures against each manual
                  handoff, and produces a fixed-price plan. Sometimes the answer is a ₱60,000
                  automation rather than a ₱900,000 platform. We would rather sell you the small
                  thing that works.
                </p>
              </div>
            </Reveal>

            <Reveal variant="right" delay={120} className="lg:col-span-5">
              <div className="card sm:p-8">
                <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-ink-500 dark:text-ink-400">
                  Four ways we help
                </h3>
                <dl className="mt-6 space-y-5">
                  {[
                    ["Ready-to-use products", "Proven systems, configured around how your business already works."],
                    ["Custom solutions", "Software built where your requirements go beyond what a product covers."],
                    ["Business systems", "Integration, automation and process improvement across the tools you run."],
                    ["Digital growth", "Websites, e-commerce, SEO and digital marketing."],
                  ].map(([term, detail]) => (
                    <div key={term} className="border-b border-ink-200 pb-4 last:border-0 last:pb-0 dark:border-ink-800">
                      <dt className="font-bold text-brand-900 dark:text-white">{term}</dt>
                      <dd className="mt-1 text-sm text-ink-600 dark:text-ink-300">{detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Our story */}
      <section aria-labelledby="story-heading" className="border-y border-ink-200 bg-ink-50/60 py-20 sm:py-24 dark:border-ink-800 dark:bg-ink-900/40">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <span className="eyebrow">Our story</span>
              <h2 id="story-heading" className="h2 mt-5">
                Built around real business problems
              </h2>
              <p className="mt-6 text-5xl font-bold tracking-tight text-accent-600 dark:text-accent-400">
                Since {SITE.founded}
              </p>
            </Reveal>
            <Reveal delay={100} className="space-y-5 prose-body lg:col-span-7">
              <p>
                GaMatech Systems was founded with a simple belief: technology should make running
                a business easier, not more complicated.
              </p>
              <p>
                Since {SITE.founded}, we have been helping businesses improve the way they operate
                through practical software, business systems and technology services. We have put
                systems into restaurants, retailers, distributors, clinics, professional services
                firms and manufacturers, in the Philippines and beyond.
              </p>
              <p>
                We bring together an understanding of business processes, software development and
                technology implementation to help organizations move beyond manual workflows and
                disconnected systems.
              </p>
              <p>
                Our focus is not simply delivering software. It is making sure the technology works
                for the people and businesses that depend on it: stock that reconciles, payroll
                that lands correctly, and food cost you can see during service.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Mission and vision */}
      <section aria-labelledby="purpose-heading" className="py-20 sm:py-24">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Our purpose</span>
            <h2 id="purpose-heading" className="h2 mt-5">
              Technology with purpose. Solutions that move businesses forward.
            </h2>
            <p className="lede mt-5">
              We believe technology should create meaningful improvements in the way businesses
              operate, compete and grow.
            </p>
          </Reveal>

          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
            {[
              {
                label: "Our mission",
                statement: "Make technology work for business.",
                detail:
                  "To empower businesses with practical, accessible and reliable technology solutions that simplify operations, improve decision-making and support sustainable growth.",
                icon: (
                  <path d="M12 3v3m0 12v3M3 12h3m12 0h3M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
                ),
              },
              {
                label: "Our vision",
                statement: "A future where every business can thrive through technology.",
                detail:
                  "To become a trusted technology partner for businesses worldwide, making innovative software, connected systems and intelligent solutions accessible to organizations of every size.",
                icon: (
                  <>
                    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
                    <circle cx="12" cy="12" r="3" />
                  </>
                ),
              },
            ].map((item, index) => (
              <Reveal key={item.label} delay={index * 100}>
                <div className="card h-full sm:p-8">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-900 text-white dark:bg-brand-600">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {item.icon}
                    </svg>
                  </span>
                  <h3 className="mt-5 text-sm font-bold uppercase tracking-[0.14em] text-accent-700 dark:text-accent-400">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-xl font-bold leading-snug text-ink-900 dark:text-white">
                    {item.statement}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. At a glance */}
      <section aria-labelledby="glance-heading" className="pb-20 sm:pb-24">
        <div className="container-page">
          <Reveal>
            <h2 id="glance-heading" className="text-sm font-bold uppercase tracking-[0.14em] text-ink-500 dark:text-ink-400">
              At a glance
            </h2>
          </Reveal>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROOF_POINTS.map((point, index) => (
              <Reveal key={point.label} delay={index * 70}>
                <div className="card h-full !p-6">
                  <dt className="text-3xl font-bold text-brand-900 dark:text-white">{point.value}</dt>
                  <dd className="mt-2 text-sm text-ink-600 dark:text-ink-300">{point.label}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
          <Reveal delay={150}>
            <p className="mt-6 max-w-3xl text-sm text-ink-600 dark:text-ink-300">
              Based in {SITE.address.city}, {SITE.address.countryName}. Remote-first and working
              with clients worldwide, with on-site discovery workshops and launch training where a
              project warrants it.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 6. How we work: the six commitments */}
      <section aria-labelledby="principles-heading" className="border-y border-ink-200 bg-ink-50/60 py-20 sm:py-24 dark:border-ink-800 dark:bg-ink-900/40">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">How we work</span>
            <h2 id="principles-heading" className="h2 mt-5">
              Six commitments we will be held to
            </h2>
            <p className="lede mt-5">
              These are not values on a wall. Each one is something you can check us against
              during a project.
            </p>
          </Reveal>

          <ul className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
            {PRINCIPLES.map((principle, index) => (
              <Reveal as="li" key={principle.title} delay={index * 70}>
                <div className="card flex h-full gap-5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-sm font-bold text-accent-700 dark:bg-accent-950/60 dark:text-accent-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-ink-900 dark:text-white">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                      {principle.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Methodology */}
      <section aria-labelledby="method-heading" className="bg-ink-50/60 pb-20 sm:pb-24 dark:bg-ink-900/40">
        <div className="container-page border-t border-ink-200 pt-20 sm:pt-24 dark:border-ink-800">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Our methodology</span>
            <h2 id="method-heading" className="h2 mt-5">
              From business needs to working solutions
            </h2>
            <p className="lede mt-5">
              A practical approach to selecting, implementing and supporting the right technology,
              whether that is one of our products or something built for you.
            </p>
          </Reveal>

          <MethodologyTimeline />
        </div>
      </section>

      {/* 8. Industries */}
      <section aria-labelledby="industries-heading" className="border-t border-ink-200 py-20 sm:py-24 dark:border-ink-800">
        <div className="container-page">
          <Reveal className="max-w-3xl">
            <span className="eyebrow">Industries we serve</span>
            <h2 id="industries-heading" className="h2 mt-5">
              Industries we know well enough to be useful on day one
            </h2>
            <p className="lede mt-5">
              Domain knowledge shortens discovery. These are the sectors where we already
              understand the vocabulary, the statutory requirements and the usual bottlenecks.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {INDUSTRIES.map((industry) => (
                <li
                  key={industry}
                  className="rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-sm font-medium text-ink-700 dark:border-ink-800 dark:bg-ink-900 dark:text-ink-200"
                >
                  {industry}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 9. Our work: case studies (placeholders on previews only) */}
      {showCaseStudies ? (
        <section aria-labelledby="work-heading" className="border-t border-ink-200 py-20 sm:py-24 dark:border-ink-800">
          <div className="container-page">
            <Reveal className="max-w-3xl">
              <span className="eyebrow">Our work</span>
              <h2 id="work-heading" className="h2 mt-5">
                Real projects, real outcomes
              </h2>
              <p className="lede mt-5">
                A look at the problems we have solved for businesses like yours.
              </p>
            </Reveal>

            <ul className="mt-12 grid gap-6 md:grid-cols-3">
              {CASE_STUDIES.length > 0
                ? CASE_STUDIES.map((study, index) => (
                    <Reveal as="li" key={study.industry} delay={index * 80}>
                      <div className="card h-full">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700 dark:text-accent-400">
                          {study.industry}
                        </p>
                        <dl className="mt-4 space-y-3 text-sm">
                          {(
                            [
                              ["Challenge", study.challenge],
                              ["Solution", study.solution],
                              ["Outcome", study.outcome],
                            ] as const
                          ).map(([term, detail]) => (
                            <div key={term}>
                              <dt className="font-bold text-ink-900 dark:text-white">{term}</dt>
                              <dd className="mt-0.5 text-ink-600 dark:text-ink-300">{detail}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </Reveal>
                  ))
                : CASE_STUDY_PLACEHOLDERS.map((label, index) => (
                    <Reveal as="li" key={label} delay={index * 80}>
                      <div className="h-full rounded-3xl border-2 border-dashed border-ink-300 p-7 dark:border-ink-700">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700 dark:text-accent-400">
                          {label}
                        </p>
                        <p className="mt-3 font-bold text-ink-900 dark:text-white">
                          Case study placeholder
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                          Client type, challenge, solution and a measurable outcome go here once
                          a completed project is approved for publication. Shown on previews only.
                        </p>
                      </div>
                    </Reveal>
                  ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* 10. Products and services, grouped by need */}
      <section aria-labelledby="together-heading" className="border-t border-ink-200 bg-ink-50/60 py-20 sm:py-24 dark:border-ink-800 dark:bg-ink-900/40">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Explore our solutions</span>
            <h2 id="together-heading" className="h2 mt-5">
              Technology that works better together
            </h2>
            <p className="lede mt-5">
              From daily operations to winning new customers, one partner for the technology your
              business depends on. Where systems need to connect, GaMa Link handles the
              integration, so you are not coordinating separate providers.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {SOLUTION_AREAS.map((area, index) => {
              const items = [
                ...area.products.map((slug) => {
                  const product = getProduct(slug)!;
                  return { href: `/products/${slug}`, name: product.name, icon: product.icon };
                }),
                ...area.services.map((slug) => {
                  const service = getService(slug)!;
                  return { href: `/services/${slug}`, name: service.name, icon: service.icon };
                }),
              ];
              return (
                <Reveal key={area.title} delay={index * 80}>
                  <div className="card h-full">
                    <h3 className="text-lg font-bold text-ink-900 dark:text-white">{area.title}</h3>
                    <p className="mt-1.5 text-sm text-ink-600 dark:text-ink-300">{area.detail}</p>
                    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                      {items.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className="group flex items-center gap-3 rounded-xl border border-ink-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-ink-900 transition-colors hover:border-accent-300 hover:text-accent-700 dark:border-ink-800 dark:bg-ink-900/60 dark:text-white dark:hover:border-accent-800 dark:hover:text-accent-400"
                          >
                            <CatalogIcon name={item.icon} className="h-5 w-5 shrink-0 text-brand-700 dark:text-brand-300" />
                            <span className="flex-1">{item.name}</span>
                            {ARROW}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. Call to action */}
      <CtaBand
        heading="Let's find out whether we are a fit"
        sub="A 30-minute call, no deck, no obligation. Worst case you leave with a clearer view of your own problem."
      />
    </>
  );
}
