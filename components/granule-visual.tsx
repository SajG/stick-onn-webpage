import type { HotmeltGrade } from "@/lib/hotmelt-grades";

function seeded(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return ((h >>> 0) % 10000) / 10000;
  };
}

function shade(hex: string, amount: number) {
  const n = parseInt(hex.slice(1), 16);
  const ch = (shift: number) => {
    const v = (n >> shift) & 255;
    const t = amount < 0 ? 0 : 255;
    return Math.round(v + (t - v) * Math.abs(amount));
  };
  return `rgb(${ch(16)}, ${ch(8)}, ${ch(0)})`;
}

type GranuleVisualProps = {
  grade: Pick<HotmeltGrade, "slug" | "swatch" | "filler">;
  className?: string;
  /** Number of granules; lower for small thumbnails */
  density?: number;
};

/** Decorative pile of hot melt granules rendered in the grade's colour. */
export function GranuleVisual({ grade, className, density = 280 }: GranuleVisualProps) {
  const rand = seeded(grade.slug);
  const clear = grade.filler === "Unfilled";
  const id = `g-${grade.slug}`;
  const cx = 200;
  const baseY = 250;

  const pellets: { x: number; y: number; rx: number; ry: number; rot: number; tone: number }[] = [];
  for (let i = 0; i < density; i++) {
    // sample inside a dome: wider at the base, rounded top
    const u = (rand() + rand()) - 1;
    const v = Math.pow(rand(), 1.15);
    const halfWidth = 160 * Math.sqrt(1 - v * 0.9);
    const x = cx + u * halfWidth;
    const domeTop = baseY - 150 * Math.sqrt(Math.max(0, 1 - Math.pow((x - cx) / 170, 2)));
    const y = baseY - (baseY - domeTop) * v + rand() * 6;
    pellets.push({
      x,
      y,
      rx: 10.5 + rand() * 4,
      ry: 7.5 + rand() * 3,
      rot: rand() * 180,
      tone: rand(),
    });
  }
  // paint back (top) to front (bottom)
  pellets.sort((a, b) => a.y - b.y);

  return (
    <svg
      viewBox="0 0 400 300"
      className={className}
      role="img"
      aria-label="Hot melt granules"
    >
      <defs>
        <radialGradient id={`${id}-shadow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0f172a" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={baseY + 12} rx="185" ry="22" fill={`url(#${id}-shadow)`} />
      {pellets.map((p, i) => {
        const base =
          p.tone < 0.33
            ? shade(grade.swatch, -0.12)
            : p.tone < 0.66
              ? grade.swatch
              : shade(grade.swatch, 0.25);
        return (
          <g key={i} transform={`rotate(${p.rot.toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)})`}>
            <ellipse
              cx={p.x.toFixed(1)}
              cy={p.y.toFixed(1)}
              rx={p.rx.toFixed(1)}
              ry={p.ry.toFixed(1)}
              fill={base}
              fillOpacity={clear ? 0.86 : 1}
              stroke={shade(grade.swatch, -0.4)}
              strokeOpacity={clear ? 0.5 : 0.3}
              strokeWidth="0.8"
            />
            <ellipse
              cx={(p.x - p.rx * 0.3).toFixed(1)}
              cy={(p.y - p.ry * 0.35).toFixed(1)}
              rx={(p.rx * 0.42).toFixed(1)}
              ry={(p.ry * 0.28).toFixed(1)}
              fill="#ffffff"
              fillOpacity={clear ? 0.75 : 0.35}
            />
          </g>
        );
      })}
    </svg>
  );
}
