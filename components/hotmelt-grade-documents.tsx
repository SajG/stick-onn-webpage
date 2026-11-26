import { BadgeCheck, Download } from "lucide-react";
import Link from "next/link";
import { allHotmeltGrades, gradeCode, gradeDocuments, hotmeltSegments } from "@/lib/hotmelt-grades";
import { gradePath } from "@/lib/hotmelt-grade-content";

export const hotmeltGradeDocumentCount = allHotmeltGrades.length * 5;

export function HotmeltGradeDocuments() {
  return (
    <section id="hotmelt-grade-documents" className="scroll-mt-24 space-y-6">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-accent">
          Hot melt grades
        </p>
        <h2 className="text-2xl font-semibold text-[var(--primary)] sm:text-3xl">
          Stick-Onn Hotmelt grade documents
        </h2>
        <p className="max-w-3xl text-sm text-slate-600">
          {allHotmeltGrades.length} EVA hot melt grades, each with its own TDS, MSDS, specification
          sheet, COA specimen and non-hazardous transport declaration ({hotmeltGradeDocumentCount}{" "}
          documents). All grades are non-hazardous for road, rail, sea and air transport.
        </p>
      </div>

      <div className="space-y-5">
        {hotmeltSegments.map((segment) => (
          <div key={segment.id} className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
            <div className="flex flex-col gap-1 border-b border-slate-100 bg-slate-50/70 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <h3 className="text-sm font-semibold text-[var(--primary)]">{segment.title}</h3>
              <p className="text-xs text-slate-500">{segment.applicator}</p>
            </div>
            <ul className="divide-y divide-slate-100">
              {segment.grades.map((grade) => (
                <li
                  key={grade.slug}
                  className="flex flex-col gap-3 px-5 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between"
                >
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden
                      className="h-8 w-8 shrink-0 rounded-full border border-slate-200 shadow-inner"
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
                      <p className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                        <span className="font-mono">{gradeCode(grade)}</span>
                        <span>{grade.colour}</span>
                        <span className="inline-flex items-center gap-0.5 font-semibold text-emerald-700">
                          <BadgeCheck className="h-3 w-3" />
                          Non-hazardous
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {gradeDocuments(grade).map((doc) => (
                      <a
                        key={doc.href}
                        href={doc.href}
                        download
                        aria-label={`Download ${doc.title} for ${grade.name}`}
                        title={doc.title}
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[var(--primary)] transition hover:border-[var(--primary)] hover:bg-[var(--primary)] hover:text-white"
                      >
                        <Download className="h-3.5 w-3.5" />
                        {doc.short}
                      </a>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
