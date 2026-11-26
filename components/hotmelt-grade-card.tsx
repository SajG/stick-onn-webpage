import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GranuleVisual } from "@/components/granule-visual";
import { gradeContent, gradePath } from "@/lib/hotmelt-grade-content";
import type { HotmeltGrade } from "@/lib/hotmelt-grades";
import { cn } from "@/lib/utils";

export function HotmeltGradeCard({
  grade,
  active = false,
}: {
  grade: HotmeltGrade;
  active?: boolean;
}) {
  const content = gradeContent[grade.slug];
  return (
    <Link
      href={gradePath(grade)}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl border bg-white transition hover:-translate-y-0.5 hover:border-[var(--primary)]/40 hover:shadow-xl hover:shadow-[var(--primary)]/5",
        active ? "border-[var(--accent)] ring-2 ring-[var(--accent)]/20" : "border-slate-200",
      )}
    >
      <div className="relative bg-gradient-to-b from-slate-50 to-white px-6 pt-4">
        <GranuleVisual grade={grade} density={160} className="mx-auto h-28 w-full max-w-[220px]" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 shadow-sm">
          {grade.filler}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="text-lg font-semibold text-[var(--primary)]">{grade.name}</h3>
          <p className="text-xs text-slate-500">{grade.colour}</p>
        </div>
        {content && <p className="text-sm leading-relaxed text-slate-600">{content.highlight}</p>}
        <dl className="mt-auto space-y-1.5 border-t border-slate-100 pt-3 text-xs">
          {[
            ["Viscosity", `${grade.viscosity.split(" @")[0].replace(/ ± [\d,]+/, "")}`],
            ["Melt range", grade.meltingRange],
            ["Softening", grade.softeningPoint],
          ].map(([label, value]) => (
            <div key={label} className="flex items-baseline justify-between gap-2">
              <dt className="text-slate-500">{label}</dt>
              <dd className="whitespace-nowrap font-semibold text-slate-800">{value}</dd>
            </div>
          ))}
        </dl>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)]">
          View grade details
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
