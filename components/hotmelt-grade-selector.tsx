import Link from "next/link";
import { Download, Flame, Settings2 } from "lucide-react";
import { gradeCode, gradeDocuments, hotmeltSegments } from "@/lib/hotmelt-grades";
import { HOTMELT_GRADES_PATH, gradePath } from "@/lib/hotmelt-grade-content";
import { cn } from "@/lib/utils";

const fillerStyles: Record<string, string> = {
  Unfilled: "bg-sky-50 text-sky-700",
  "Semi-filled": "bg-amber-50 text-amber-700",
  Filled: "bg-slate-100 text-slate-700",
};

export function HotmeltGradeSelector({
  title = "Hot melt grade selector",
  intro = "EVA hot melt granules matched to your machine and edge band. Choose by applicator type, then by colour so the glue line disappears against the edge band.",
}: {
  title?: string;
  intro?: string;
}) {
  return (
    <section
      id="hotmelt-grades"
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
    >
      <div className="mb-6 space-y-2">
        <div className="flex items-center gap-2">
          <Flame className="h-4 w-4 text-accent" />
          <h2 className="text-lg font-semibold text-[var(--primary)] sm:text-xl">{title}</h2>
        </div>
        <p className="max-w-3xl text-sm text-slate-600">{intro}</p>
        <Link
          href={HOTMELT_GRADES_PATH}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--primary-dark)]"
        >
          View all grades &amp; full specs →
        </Link>
      </div>

      <div className="space-y-8">
        {hotmeltSegments.map((segment) => (
          <div key={segment.id} className="space-y-4">
            <div className="flex flex-col gap-2 border-b border-slate-100 pb-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="text-base font-semibold text-[var(--primary)]">{segment.title}</h3>
                <p className="text-xs uppercase tracking-[0.14em] text-slate-400">{segment.method}</p>
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {[
                  segment.application,
                  segment.material,
                  segment.appliedSurface && `${segment.appliedSurface} application`,
                ]
                  .filter(Boolean)
                  .map((chip) => (
                    <span key={chip} className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600">
                      {chip}
                    </span>
                  ))}
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--primary)]/[0.06] px-2.5 py-1 font-medium text-[var(--primary)]">
                  <Settings2 className="h-3 w-3" />
                  {segment.applicator}
                </span>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {segment.grades.map((grade) => (
                <article
                  key={grade.name}
                  className="flex flex-col gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-[var(--primary)]/40"
                >
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden
                      className="h-9 w-9 shrink-0 rounded-full border border-slate-200 shadow-inner"
                      style={{
                        background: `radial-gradient(circle at 30% 30%, #ffffff 0%, ${grade.swatch} 60%)`,
                      }}
                    />
                    <div className="min-w-0">
                      <Link
                        href={gradePath(grade)}
                        className="font-semibold leading-tight text-[var(--primary)] hover:text-[var(--accent)] hover:underline"
                      >
                        {grade.name}
                      </Link>
                      <p className="text-xs text-slate-500">{grade.colour}</p>
                    </div>
                  </div>
                  <span
                    className={cn(
                      "w-fit rounded-full px-2 py-0.5 text-[11px] font-semibold",
                      fillerStyles[grade.filler],
                    )}
                  >
                    {grade.filler}
                  </span>
                  <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-xs">
                    <dt className="text-slate-500">Viscosity</dt>
                    <dd className="text-right font-medium text-slate-800">{grade.viscosity}</dd>
                    {grade.density && (
                      <>
                        <dt className="text-slate-500">Density</dt>
                        <dd className="text-right font-medium text-slate-800">{grade.density}</dd>
                      </>
                    )}
                    <dt className="text-slate-500">Softening point</dt>
                    <dd className="text-right font-medium text-slate-800">{grade.softeningPoint}</dd>
                    <dt className="text-slate-500">Melting range</dt>
                    <dd className="text-right font-medium text-slate-800">{grade.meltingRange}</dd>
                  </dl>
                  <div className="mt-auto border-t border-slate-100 pt-3">
                    <p className="mb-1.5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                      <span>Documents</span>
                      <span className="font-mono normal-case tracking-normal">{gradeCode(grade)}</span>
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {gradeDocuments(grade).map((doc) => (
                        <a
                          key={doc.href}
                          href={doc.href}
                          download
                          aria-label={`Download ${doc.title} for ${grade.name}`}
                          title={doc.title}
                          className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-2 py-1 text-[11px] font-semibold text-[var(--primary)] transition hover:border-[var(--primary)] hover:bg-[var(--primary)] hover:text-white"
                        >
                          <Download className="h-3 w-3" />
                          {doc.short}
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-6 text-xs text-slate-500">
        Values are typical and for guidance, not a specification. Every grade has its own TDS,
        MSDS, specification sheet, COA specimen and non-hazardous declaration. Not sure
        which grade fits your line?{" "}
        <Link
          href="/contact?product=Stick-Onn%20Hotmelt%20Adhesive#contact-form"
          className="font-semibold text-[var(--primary)] hover:underline"
        >
          Ask our technical team
        </Link>
        .
      </p>
    </section>
  );
}
