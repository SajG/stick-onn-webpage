import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, MessageCircle, Palette, Settings2, Thermometer } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqSection } from "@/components/faq-section";
import { GranuleVisual } from "@/components/granule-visual";
import { HotmeltGradeCard } from "@/components/hotmelt-grade-card";
import { JsonLd } from "@/components/json-ld";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import {
  HOTMELT_GRADES_PATH,
  gradePath,
  gradeShort,
  segmentContent,
} from "@/lib/hotmelt-grade-content";
import { allHotmeltGrades, hotmeltSegments } from "@/lib/hotmelt-grades";
import {
  absoluteUrl,
  createBreadcrumbSchema,
  createFaqSchema,
  createPageMetadata,
  whatsappUrl,
} from "@/lib/seo";
import type { FaqItem } from "@/lib/types";

export const metadata = createPageMetadata({
  title: "Hot Melt Adhesive Grades for Edge Banding & Mattresses | Stick-Onn Hotmelt",
  description:
    "Compare all 10 Stick-Onn Hotmelt EVA hot melt grades: SM series for manual edge banders, SA series for throughfeed lines and SMT-01 for pocket spring mattresses. Specs, TDS & MSDS.",
  path: HOTMELT_GRADES_PATH,
  images: ["/images/products/hotmelt-throughfeed-30kg.png"],
  keywords: [
    "hot melt adhesive grades",
    "edge banding hot melt adhesive",
    "EVA hot melt granules India",
    "throughfeed edge banding glue",
    "manual edge banding hot melt",
    "pocket spring mattress hot melt",
    "hot melt adhesive manufacturer Pune",
    "Stick-Onn Hotmelt",
    ...allHotmeltGrades.map((g) => g.name),
  ],
});

const faqs: FaqItem[] = [
  {
    question: "Which hot melt grade should I use for a manual edge banding machine?",
    answer:
      "Use the SM series — Stick-Onn Hotmelt SMWT, SMSWT, SMYT, SMSYT or SMFW. They run at 18,000–25,000 cP and 130–180°C, which suits the slower feed speed of manual and semi-automatic edge banders.",
  },
  {
    question: "Which hot melt grade is best for automatic and throughfeed edge banders?",
    answer:
      "Use the SA series — Stick-Onn Hotmelt SAWT, SAYT, SAFW or SASYT. Their higher viscosity (40,000–80,000 cP) and softening point (90–105°C) give strong green tack and edge holding at line speed. SASYT has the highest heat resistance in the range.",
  },
  {
    question: "What is the difference between filled and unfilled hot melt?",
    answer:
      "Unfilled grades (WT, YT, SWT, SYT) contain no mineral filler and give a clear, transparent glue line that disappears against the edge band. Filled grades (FW) contain mineral filler for higher density, gap filling and lower cost, with an opaque frosty-white glue line. Semi-filled SASYT balances both.",
  },
  {
    question: "How do I choose between white, yellow and frosty white grades?",
    answer:
      "Match the granule colour to your edge band. Watery-white (WT) and semi-white (SWT) grades suit white, light and high-gloss edge bands. Yellow (YT) and semi-yellow (SYT) grades blend into wood-grain and darker tones. Frosty white (FW) is an economical choice for solid-colour edge bands.",
  },
  {
    question: "Are Stick-Onn hot melt grades hazardous for transport?",
    answer:
      "No. All Stick-Onn Hotmelt grades are non-hazardous and not classified as dangerous goods for road, rail, sea or air transport. Every grade has a downloadable TDS, MSDS, specification sheet, COA specimen and Haz / Non-Haz declaration.",
  },
];

const chooseSteps = [
  {
    icon: Settings2,
    title: "Pick by machine",
    body: "Manual edge bander → SM series. Automatic / throughfeed line → SA series. Pocket spring mattress spray → SMT-01.",
  },
  {
    icon: Palette,
    title: "Match your edge band colour",
    body: "White & high-gloss → WT / SWT. Wood-grain & dark tones → YT / SYT. Solid colours on a budget → frosty white FW.",
  },
  {
    icon: Thermometer,
    title: "Check heat & volume",
    body: "Need more heat resistance or gap filling? Step up to a filled or semi-filled grade like SMFW, SAFW or SASYT.",
  },
];

export default function HotmeltGradesPage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Stick-Onn Hotmelt adhesive grades",
    itemListElement: allHotmeltGrades.map((grade, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `${grade.name}`,
      url: absoluteUrl(gradePath(grade)),
    })),
  };

  return (
    <div className="container-balanced flex flex-col gap-12 pb-10">
      <div className="-mb-8">
        <Breadcrumbs
          items={[{ label: "Products", href: "/products" }, { label: "Hot melt grades" }]}
        />
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#061c3d] via-[var(--primary)] to-[#0d4aa6] text-white">
        <span className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[var(--accent)]/25 blur-3xl" />
        <span className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="relative grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:p-14">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
              Stick-Onn Hotmelt range
            </p>
            <h1 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Hot melt adhesive grades for every edge bander
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-white/80">
              Ten EVA hot melt grades made in Pune — for manual edge banding machines,
              automatic throughfeed lines and pocket spring mattress assembly. Colour-matched
              granules for an invisible glue line, with full technical and safety documentation
              for every grade.
            </p>
            <dl className="grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["10", "grades"],
                ["3", "applications"],
                ["130–210°C", "working range"],
                ["Non-haz", "for transport"],
              ].map(([v, k]) => (
                <div key={k} className="rounded-2xl border border-white/15 bg-white/[0.06] p-3">
                  <dd className="text-lg font-semibold">{v}</dd>
                  <dt className="text-[11px] text-white/60">{k}</dt>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap gap-3">
              <a
                href="#grades"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:bg-[#e86e00]"
              >
                Explore grades
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/downloads#hotmelt-grade-documents"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold transition hover:border-white hover:bg-white/10"
              >
                <Download className="h-4 w-4" />
                TDS &amp; MSDS
              </Link>
              <a
                href={whatsappUrl(
                  "Hi Stick-Onn team, I need help choosing a hot melt grade for my edge banding machine.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1da851]"
              >
                <MessageCircle className="h-4 w-4" />
                Ask an expert
              </a>
            </div>
          </div>
          <div className="relative mx-auto grid w-full max-w-md grid-cols-2 gap-3">
            {[allHotmeltGrades[0], allHotmeltGrades[2], allHotmeltGrades[4], allHotmeltGrades[8]].map(
              (grade) => (
                <Link
                  key={grade.slug}
                  href={gradePath(grade)}
                  className="group rounded-2xl bg-white p-3 shadow-xl shadow-black/20 transition hover:-translate-y-1"
                >
                  <GranuleVisual grade={grade} density={160} className="h-24 w-full" />
                  <p className="mt-1 text-center text-sm font-semibold text-[var(--primary)]">
                    {gradeShort(grade)}
                  </p>
                  <p className="text-center text-[11px] text-slate-500">{grade.colour.split(" /")[0]}</p>
                </Link>
              ),
            )}
          </div>
        </div>
      </section>

      {/* How to choose */}
      <section className="space-y-5">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">Grade selector</p>
          <h2 className="mt-1 text-2xl font-semibold text-[var(--primary)] sm:text-3xl">
            Choose the right grade in three steps
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {chooseSteps.map(({ icon: Icon, title, body }, index) => (
            <div key={title} className="rounded-3xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary)] text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Step {index + 1}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[var(--primary)]">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Segments */}
      <div id="grades" className="scroll-mt-24 space-y-14">
        {hotmeltSegments.map((segment) => {
          const seg = segmentContent[segment.id];
          return (
            <section key={segment.id} id={segment.id} className="scroll-mt-24 space-y-6">
              <div className="grid items-center gap-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 md:grid-cols-[1fr_200px]">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                    {segment.method}
                  </p>
                  <h2 className="text-2xl font-semibold text-[var(--primary)] sm:text-3xl">
                    {seg.label} hot melt
                  </h2>
                  <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
                    For {seg.useSentence}. {seg.seriesNote}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {[segment.application, segment.material, segment.applicator]
                      .filter(Boolean)
                      .map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600"
                        >
                          {chip}
                        </span>
                      ))}
                  </div>
                </div>
                {seg.showImage && (
                  <div className="relative mx-auto hidden aspect-square w-full max-w-[200px] overflow-hidden rounded-2xl md:block">
                    <Image src={seg.image} alt={seg.imageAlt} fill sizes="200px" className="object-cover" />
                  </div>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {segment.grades.map((grade) => (
                  <HotmeltGradeCard key={grade.slug} grade={grade} />
                ))}
              </div>

              {segment.grades.length > 1 && (
                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[720px] text-sm">
                      <caption className="sr-only">{seg.label} hot melt grade comparison</caption>
                      <thead>
                        <tr className="bg-[var(--primary)] text-left text-xs uppercase tracking-[0.12em] text-white">
                          <th className="px-5 py-3 font-semibold">Grade</th>
                          <th className="px-3 py-3 font-semibold">Colour</th>
                          <th className="px-3 py-3 font-semibold">Type</th>
                          <th className="px-3 py-3 font-semibold">Viscosity</th>
                          <th className="px-3 py-3 font-semibold">Density</th>
                          <th className="px-3 py-3 font-semibold">Softening</th>
                          <th className="px-3 py-3 font-semibold">Melt range</th>
                        </tr>
                      </thead>
                      <tbody>
                        {segment.grades.map((grade, index) => (
                          <tr key={grade.slug} className={index % 2 ? "bg-white" : "bg-slate-50/70"}>
                            <td className="px-5 py-3">
                              <Link
                                href={gradePath(grade)}
                                className="font-semibold text-[var(--primary)] hover:text-[var(--accent)] hover:underline"
                              >
                                {grade.name}
                              </Link>
                            </td>
                            <td className="px-3 py-3 text-slate-600">
                              <span className="inline-flex items-center gap-2">
                                <span
                                  aria-hidden
                                  className="h-3.5 w-3.5 shrink-0 rounded-full border border-slate-300"
                                  style={{ background: grade.swatch }}
                                />
                                {grade.colour.split(" /")[0]}
                              </span>
                            </td>
                            <td className="px-3 py-3 text-slate-600">{grade.filler}</td>
                            <td className="px-3 py-3 text-slate-600">{grade.viscosity}</td>
                            <td className="px-3 py-3 text-slate-600">{grade.density ?? "—"}</td>
                            <td className="px-3 py-3 text-slate-600">{grade.softeningPoint}</td>
                            <td className="px-3 py-3 font-medium text-slate-800">{grade.meltingRange}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Documents band */}
      <section className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-[var(--primary)]/20 bg-gradient-to-br from-white via-[#f5f9ff] to-white p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="space-y-1.5">
          <h2 className="text-xl font-semibold text-[var(--primary)]">
            TDS, MSDS, COA &amp; Non-Haz declaration for every grade
          </h2>
          <p className="text-sm text-slate-600">
            50 free PDF documents — share them with your purchase, QA and safety teams.
          </p>
        </div>
        <Link
          href="/downloads#hotmelt-grade-documents"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-dark)]"
        >
          <Download className="h-4 w-4" />
          Download documents
        </Link>
      </section>

      <FaqSection faqs={faqs} title="Hot melt grade questions" limit={faqs.length} />

      <WhatsAppCta
        heading="Not sure which hot melt grade fits your line?"
        description="Tell us your machine, edge band and monthly volume. We'll recommend a grade, send a sample and quote bulk pricing for 30 kg bags with pan-India delivery."
        productName="Stick-Onn Hotmelt adhesive"
      />

      <JsonLd
        data={[
          itemList,
          createFaqSchema(faqs),
          createBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: "Hot melt grades", path: HOTMELT_GRADES_PATH },
          ]),
        ]}
      />
    </div>
  );
}
