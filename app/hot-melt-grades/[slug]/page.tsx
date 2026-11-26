import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ClipboardList,
  Download,
  FileText,
  FlaskConical,
  Layers,
  MessageCircle,
  Package,
  ShieldAlert,
  Truck,
} from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqSection } from "@/components/faq-section";
import { GranuleVisual } from "@/components/granule-visual";
import { HotmeltGradeCard } from "@/components/hotmelt-grade-card";
import { JsonLd } from "@/components/json-ld";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { companyInfo } from "@/lib/data";
import {
  HOTMELT_GRADES_PATH,
  getGrade,
  gradeContent,
  gradeFaqs,
  gradePath,
  gradeShort,
  gradeSpecRows,
  segmentContent,
} from "@/lib/hotmelt-grade-content";
import { allHotmeltGrades, gradeCode, gradeDocuments, hotmeltSegments } from "@/lib/hotmelt-grades";
import {
  absoluteUrl,
  createBreadcrumbSchema,
  createFaqSchema,
  createPageMetadata,
  whatsappUrl,
} from "@/lib/seo";
import { cn } from "@/lib/utils";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return allHotmeltGrades.map((grade) => ({ slug: grade.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const grade = getGrade(slug);
  if (!grade) return { title: "Grade not found" };
  const seg = segmentContent[grade.segment.id];
  const short = gradeShort(grade);
  return createPageMetadata({
    title: `${grade.name} — EVA Hot Melt Adhesive ${seg.forPhrase}`,
    description: `${grade.name}: ${grade.colour.toLowerCase()} ${grade.filler.toLowerCase()} EVA hot melt, ${grade.viscosity}, melting range ${grade.meltingRange}. ${seg.label}. TDS, MSDS & COA download. 30 kg bags, pan-India supply.`,
    path: gradePath(grade),
    images: [seg.image],
    keywords: [
      `${grade.name}`,
      `${short} hot melt`,
      `Stick-Onn ${short}`,
      `${seg.label.toLowerCase()} hot melt adhesive`,
      "edge banding hot melt adhesive India",
      "EVA hot melt granules",
      `${grade.colour.split(" /")[0].toLowerCase()} hot melt glue`,
      "hot melt adhesive manufacturer Pune",
    ],
  });
}

const docIcons = {
  TDS: FileText,
  MSDS: ShieldAlert,
  Spec: FlaskConical,
  COA: BadgeCheck,
  "Non-Haz": Truck,
} as const;

export default async function HotmeltGradePage({ params }: { params: Params }) {
  const { slug } = await params;
  const grade = getGrade(slug);
  if (!grade) notFound();

  const seg = segmentContent[grade.segment.id];
  const content = gradeContent[grade.slug];
  const specs = gradeSpecRows(grade);
  const faqs = gradeFaqs(grade);
  const docs = gradeDocuments(grade);
  const tds = docs[0];
  const siblings = grade.segment.grades;
  const otherGrades = allHotmeltGrades.filter(
    (g) => g.segment.id !== grade.segment.id,
  );
  const productLabel = `${grade.name} hot melt adhesive`;

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${grade.name} Hot Melt Adhesive`,
    description: content.summary,
    sku: gradeCode(grade),
    mpn: gradeCode(grade),
    image: absoluteUrl(seg.image),
    url: absoluteUrl(gradePath(grade)),
    category: "Hot Melt Adhesive",
    color: grade.colour,
    brand: { "@type": "Brand", name: companyInfo.name },
    manufacturer: { "@type": "Organization", name: companyInfo.legal },
    isVariantOf: {
      "@type": "ProductGroup",
      name: "Stick-Onn Hotmelt Adhesive",
      url: absoluteUrl(HOTMELT_GRADES_PATH),
    },
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/contact?product=${encodeURIComponent(productLabel)}`),
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: companyInfo.legal },
    },
    additionalProperty: specs.map((row) => ({
      "@type": "PropertyValue",
      name: row.label,
      value: row.value,
    })),
  };

  return (
    <div className="container-balanced flex flex-col gap-10 pb-10">
      <Breadcrumbs
        items={[
          { label: "Products", href: "/products" },
          { label: "Hot melt grades", href: HOTMELT_GRADES_PATH },
          { label: grade.name },
        ]}
      />

      {/* Hero */}
      <section className="relative -mt-4 overflow-hidden rounded-3xl bg-gradient-to-br from-[#061c3d] via-[var(--primary)] to-[#0d4aa6] text-white">
        <span className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--accent)]/25 blur-3xl" />
        <span className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="relative grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:p-12">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-white/10 px-3 py-1 font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                {seg.label}
              </span>
              <span className="rounded-full border border-white/20 px-3 py-1 font-mono text-white/80">
                {gradeCode(grade)}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-3 py-1 font-semibold text-emerald-200">
                <BadgeCheck className="h-3.5 w-3.5" />
                Non-hazardous
              </span>
            </div>
            <div className="space-y-3">
              <h1 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.75rem]">
                {grade.name}
                <span className="mt-2 block text-lg font-medium text-white/75 sm:text-xl">
                  EVA Hot Melt Adhesive {seg.forPhrase}
                </span>
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-white/85">{content.highlight}.</p>
            </div>
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                {
                  k: "Viscosity",
                  v: `${grade.viscosity.split(" @")[0].replace(/ ± [\d,]+/, "")}`,
                  u: `${grade.viscosity.match(/± [\d,]+/)?.[0] ?? ""} @${grade.viscosity.split(" @")[1] ?? ""}`,
                },
                { k: "Melting range", v: grade.meltingRange, u: "application temp." },
                { k: "Softening point", v: grade.softeningPoint, u: "ring & ball" },
                { k: "Type", v: grade.filler, u: "EVA granules" },
              ].map((stat) => (
                <div key={stat.k} className="rounded-2xl border border-white/15 bg-white/[0.06] p-3.5">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60">
                    {stat.k}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold leading-snug sm:text-base">{stat.v}</dd>
                  <dd className="text-[11px] text-white/55">{stat.u}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/contact?product=${encodeURIComponent(productLabel)}#contact-form`}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:bg-[#e86e00]"
              >
                Get a quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={tds.href}
                download
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold transition hover:border-white hover:bg-white/10"
              >
                <Download className="h-4 w-4" />
                Download TDS
              </a>
              <a
                href={whatsappUrl(
                  `Hi Stick-Onn team, I'd like a quote and sample for ${grade.name} hot melt (${gradeCode(grade)}).`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1da851]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[2rem] bg-gradient-to-b from-white to-slate-100 p-6 shadow-2xl shadow-black/30">
              <GranuleVisual grade={grade} className="mx-auto h-auto w-full max-w-md" />
              <div className="mt-2 flex items-center justify-between gap-3 border-t border-slate-200 pt-4 text-slate-700">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden
                    className="h-6 w-6 rounded-full border border-slate-300"
                    style={{ background: `radial-gradient(circle at 30% 30%, #fff 0%, ${grade.swatch} 65%)` }}
                  />
                  <span className="text-sm font-semibold">{grade.colour}</span>
                </div>
                <span className="text-xs text-slate-500">Granules</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px] lg:items-start">
        <div className="flex min-w-0 flex-col gap-8">
          {/* Overview */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-[var(--primary)] sm:text-2xl">
              About {grade.name}
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">{content.summary}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{seg.seriesNote}</p>
            <div className="mt-6 rounded-2xl bg-[#f5f9ff] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                Best for
              </p>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {content.bestFor.map((item) => (
                  <li key={item} className="flex gap-2 text-sm font-medium text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Technical data */}
          <section
            id="technical-data"
            className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white"
          >
            <div className="flex flex-col gap-1 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-end sm:justify-between sm:px-8">
              <div className="flex items-center gap-2">
                <ClipboardList className="h-5 w-5 text-[var(--accent)]" />
                <h2 className="text-xl font-semibold text-[var(--primary)]">Technical data</h2>
              </div>
              <p className="text-xs text-slate-500">Typical values, for guidance only</p>
            </div>
            <table className="w-full text-sm">
              <tbody>
                {specs.map((row, index) => (
                  <tr key={row.label} className={index % 2 === 0 ? "bg-slate-50/70" : "bg-white"}>
                    <th
                      scope="row"
                      className="w-[42%] px-6 py-3 text-left font-normal text-slate-500 sm:px-8"
                    >
                      {row.label}
                    </th>
                    <td className="px-6 py-3 font-semibold text-slate-800 sm:px-8">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* Applications + how to apply */}
          <div className="grid gap-5 md:grid-cols-2">
            <section className="rounded-3xl border border-slate-200 bg-white p-6">
              <div className="mb-4 flex items-center gap-2">
                <Layers className="h-5 w-5 text-[var(--accent)]" />
                <h2 className="text-lg font-semibold text-[var(--primary)]">Applications</h2>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {seg.areas.map((area) => (
                  <li key={area} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    {area}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                Substrates
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {seg.substrates.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-[var(--primary)]/15 px-3 py-1 text-xs font-medium text-[var(--primary)]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </section>
            <section className="rounded-3xl border border-slate-200 bg-white p-6">
              <div className="mb-4 flex items-center gap-2">
                <ClipboardList className="h-5 w-5 text-[var(--accent)]" />
                <h2 className="text-lg font-semibold text-[var(--primary)]">How to apply</h2>
              </div>
              <ol className="space-y-3 text-sm text-slate-700">
                {seg.steps.map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-xs font-semibold text-white">
                      {index + 1}
                    </span>
                    <span className="leading-relaxed">
                      {step.replace("the grade's melting range", grade.meltingRange)}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {/* Compare */}
          {siblings.length > 1 && (
            <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
              <div className="px-6 pt-6 sm:px-8">
                <h2 className="text-xl font-semibold text-[var(--primary)]">
                  Compare {seg.label.toLowerCase()} grades
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Choose by edge band colour first, then by temperature range.
                </p>
              </div>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[620px] text-sm">
                  <thead>
                    <tr className="border-y border-slate-100 bg-slate-50 text-left text-xs uppercase tracking-[0.12em] text-slate-500">
                      <th className="px-6 py-3 font-semibold sm:px-8">Grade</th>
                      <th className="px-3 py-3 font-semibold">Colour</th>
                      <th className="px-3 py-3 font-semibold">Type</th>
                      <th className="px-3 py-3 font-semibold">Viscosity</th>
                      <th className="px-3 py-3 font-semibold">Melt range</th>
                      <th className="px-3 py-3 font-semibold">Softening</th>
                    </tr>
                  </thead>
                  <tbody>
                    {siblings.map((s) => {
                      const current = s.slug === grade.slug;
                      return (
                        <tr
                          key={s.slug}
                          className={cn(
                            "border-b border-slate-100 last:border-0",
                            current && "bg-[var(--accent)]/[0.06]",
                          )}
                        >
                          <td className="px-6 py-3 sm:px-8">
                            {current ? (
                              <span className="font-semibold text-[var(--accent)]">
                                {gradeShort(s)} <span className="text-xs font-normal">(this grade)</span>
                              </span>
                            ) : (
                              <Link
                                href={gradePath(s)}
                                className="font-semibold text-[var(--primary)] hover:underline"
                              >
                                {gradeShort(s)}
                              </Link>
                            )}
                          </td>
                          <td className="px-3 py-3 text-slate-600">
                            <span className="inline-flex items-center gap-2">
                              <span
                                aria-hidden
                                className="h-3.5 w-3.5 shrink-0 rounded-full border border-slate-300"
                                style={{ background: s.swatch }}
                              />
                              {s.colour.split(" /")[0]}
                            </span>
                          </td>
                          <td className="px-3 py-3 text-slate-600">{s.filler}</td>
                          <td className="px-3 py-3 text-slate-600">{s.viscosity}</td>
                          <td className="whitespace-nowrap px-3 py-3 text-slate-600">{s.meltingRange}</td>
                          <td className="whitespace-nowrap px-3 py-3 text-slate-600">{s.softeningPoint}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          <FaqSection faqs={faqs} title={`${grade.name} — questions`} limit={faqs.length} />
        </div>

        {/* Sidebar */}
        <aside className="flex flex-col gap-5 lg:sticky lg:top-24">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-[var(--primary)]">Download documents</h2>
            <p className="mt-0.5 text-xs text-slate-500">Free PDFs · {gradeCode(grade)}</p>
            <div className="mt-4 grid gap-2">
              {docs.map((doc) => {
                const Icon = docIcons[doc.short as keyof typeof docIcons] ?? FileText;
                return (
                  <a
                    key={doc.href}
                    href={doc.href}
                    download
                    aria-label={`Download ${doc.title} for ${grade.name}`}
                    className="group flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-2.5 transition hover:border-[var(--primary)] hover:bg-[var(--primary)] hover:text-white"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--primary)]/[0.07] text-[var(--primary)] transition group-hover:bg-white/20 group-hover:text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1 text-sm font-semibold leading-tight">
                      {doc.title}
                    </span>
                    <Download className="h-4 w-4 shrink-0 opacity-50 group-hover:opacity-100" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="relative aspect-[4/3] bg-gradient-to-b from-slate-50 to-slate-100">
              {seg.showImage ? (
                <Image src={seg.image} alt={seg.imageAlt} fill sizes="320px" className="object-cover" />
              ) : (
                <GranuleVisual grade={grade} className="absolute inset-0 m-auto h-[85%] w-[85%]" />
              )}
            </div>
            <div className="space-y-3 p-5">
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-[var(--accent)]" />
                <h2 className="text-sm font-semibold text-[var(--primary)]">Packaging &amp; supply</h2>
              </div>
              <p className="text-sm text-slate-600">
                30 kg bags · 12-month shelf life · pan-India delivery from our Pune plant.
              </p>
              <Link
                href={`/contact?product=${encodeURIComponent(productLabel)}#contact-form`}
                className="block w-full rounded-full bg-[var(--primary)] py-2.5 text-center text-sm font-semibold text-white transition hover:bg-[var(--primary-dark)]"
              >
                Request quote or sample
              </Link>
            </div>
          </div>

          <Link
            href={HOTMELT_GRADES_PATH}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-[var(--primary)] transition hover:border-[var(--primary)]"
          >
            All {allHotmeltGrades.length} hot melt grades
            <ArrowRight className="h-4 w-4" />
          </Link>
        </aside>
      </div>

      {/* Other grades */}
      <section className="space-y-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
              More from the range
            </p>
            <h2 className="text-2xl font-semibold text-[var(--primary)]">Other Stick-Onn hot melt grades</h2>
          </div>
          <Link
            href={HOTMELT_GRADES_PATH}
            className="text-sm font-semibold text-[var(--primary)] hover:underline"
          >
            Compare all grades →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {otherGrades.slice(0, 4).map((g) => (
            <HotmeltGradeCard key={g.slug} grade={g} />
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {hotmeltSegments.flatMap((s) => s.grades).map((g) => (
            <Link
              key={g.slug}
              href={gradePath(g)}
              aria-current={g.slug === grade.slug ? "page" : undefined}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm font-medium transition",
                g.slug === grade.slug
                  ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                  : "border-slate-200 bg-white text-[var(--primary)] hover:border-[var(--primary)]",
              )}
            >
              {g.name}
            </Link>
          ))}
        </div>
      </section>

      <WhatsAppCta
        heading={`Need ${grade.name} for your line?`}
        description="Share your machine, edge band and monthly volume — our technical team will confirm the grade, send a sample and quote bulk pricing."
        productName={productLabel}
      />

      <JsonLd
        data={[
          productSchema,
          createFaqSchema(faqs),
          createBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: "Hot melt grades", path: HOTMELT_GRADES_PATH },
            { name: grade.name, path: gradePath(grade) },
          ]),
        ]}
      />
    </div>
  );
}
