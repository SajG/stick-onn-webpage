export type DocumentFile = {
  href: string;
  /** Shown when a product has more than one grade document */
  label?: string;
  pages: number;
  size: string;
};

export type HazardStatus = {
  hazardous: boolean;
  /** Short badge text, e.g. "Non-hazardous" or "UN 1133 · Class 3" */
  label: string;
};

export type DocumentKind = "tds" | "sds" | "spec" | "coa" | "haz";

export type ProductDocuments = {
  productSlug: string;
  /** Internal product code printed on every document */
  code: string;
  category: DownloadCategory;
  chemistry: string;
  hazard: HazardStatus;
  tds: DocumentFile[];
  sds: DocumentFile[];
  /** Specification & composition sheet */
  spec: DocumentFile[];
  /** Certificate of Analysis — specimen format with acceptance limits */
  coa: DocumentFile[];
  /** Hazardous / non-hazardous transport (DG) declaration */
  haz: DocumentFile[];
};

export const documentKinds: {
  kind: DocumentKind;
  short: string;
  title: string;
  description: string;
}[] = [
  {
    kind: "tds",
    short: "TDS",
    title: "Technical Data Sheet",
    description: "Typical properties, coverage, application method and pack sizes.",
  },
  {
    kind: "sds",
    short: "MSDS",
    title: "Material Safety Data Sheet",
    description: "16-section GHS safety data: hazards, first aid, handling, storage and disposal.",
  },
  {
    kind: "spec",
    short: "Spec",
    title: "Specification & Composition",
    description: "Product identification, HS code, specification limits and chemical composition.",
  },
  {
    kind: "coa",
    short: "COA",
    title: "Certificate of Analysis (specimen)",
    description:
      "Format and acceptance limits. Every batch ships with a signed COA showing its actual results.",
  },
  {
    kind: "haz",
    short: "Haz / Non-Haz",
    title: "Hazardous / Non-Hazardous Declaration",
    description:
      "Transport classification for road, rail, sea and air, with UN number, class and packing group where applicable.",
  },
];

const nonHaz: HazardStatus = { hazardous: false, label: "Non-hazardous" };

export const downloadCategories = [
  "Wood & Laminate",
  "MS Polymer",
  "Industrial",
  "Spray",
] as const;

export type DownloadCategory = (typeof downloadCategories)[number];

export const brochure = {
  title: "Synergy Bonding Solutions — Complete Product Brochure",
  href: "/downloads/synergy-bonding-product-brochure.pdf",
  cover: "/images/downloads/brochure-cover.jpg",
  pages: 24,
  size: "4.1 MB",
  highlights: [
    "Full Stick-Onn industrial range with technical data",
    "Polygum professional woodworking adhesives",
    "Hot melt grade selector and industrial packaging grades",
    "Pack sizes, applications and company certifications",
  ],
};

const tds = (slug: string, pages: number, size: string, label?: string): DocumentFile => ({
  href: `/downloads/tds/${slug}-tds.pdf`,
  pages,
  size,
  label,
});

const spec = (slug: string, label?: string): DocumentFile => ({
  href: `/downloads/spec/${slug}-spec.pdf`,
  pages: 2,
  size: "46 KB",
  label,
});

const coa = (slug: string, label?: string): DocumentFile => ({
  href: `/downloads/coa/${slug}-coa.pdf`,
  pages: 1,
  size: "43 KB",
  label,
});

const haz = (slug: string, pages: 1 | 2, label?: string): DocumentFile => ({
  href: `/downloads/haz/${slug}-haz-declaration.pdf`,
  pages,
  size: pages === 1 ? "43 KB" : "45 KB",
  label,
});

const sds = (slug: string, pages: number, size: string, label?: string): DocumentFile => ({
  href: `/downloads/sds/${slug}-sds.pdf`,
  pages,
  size,
  label,
});

export const productDocuments: ProductDocuments[] = [
  {
    productSlug: "stick-onn-pur-adhesive",
    code: "SO-PUR",
    hazard: nonHaz,
    category: "Industrial",
    chemistry: "1K moisture-curing polyurethane",
    tds: [tds("stick-onn-pur-adhesive", 2, "11 KB")],
    sds: [sds("stick-onn-pur-adhesive", 5, "199 KB")],
    spec: [spec("stick-onn-pur-adhesive")],
    coa: [coa("stick-onn-pur-adhesive")],
    haz: [haz("stick-onn-pur-adhesive", 1)],
  },
  {
    productSlug: "clout-d3",
    code: "SO-D3",
    hazard: nonHaz,
    category: "Wood & Laminate",
    chemistry: "D3 cross-linked PVA",
    tds: [tds("clout-d3", 1, "152 KB")],
    sds: [sds("clout-d3", 4, "178 KB")],
    spec: [spec("clout-d3")],
    coa: [coa("clout-d3")],
    haz: [haz("clout-d3", 1)],
  },
  {
    productSlug: "aqua-plus",
    code: "SO-AQ",
    hazard: nonHaz,
    category: "Wood & Laminate",
    chemistry: "Waterproof cross-linking PVA",
    tds: [tds("aqua-plus", 1, "149 KB")],
    sds: [sds("aqua-plus", 4, "178 KB")],
    spec: [spec("aqua-plus")],
    coa: [coa("aqua-plus")],
    haz: [haz("aqua-plus", 1)],
  },
  {
    productSlug: "drill-free",
    code: "SO-DF",
    hazard: nonHaz,
    category: "MS Polymer",
    chemistry: "High-tack MS Polymer",
    tds: [tds("drill-free", 2, "659 KB")],
    sds: [sds("drill-free", 4, "179 KB")],
    spec: [spec("drill-free")],
    coa: [coa("drill-free")],
    haz: [haz("drill-free", 1)],
  },
  {
    productSlug: "lam2lam",
    code: "SO-L2L",
    hazard: nonHaz,
    category: "MS Polymer",
    chemistry: "Solvent-free MS Polymer",
    tds: [tds("lam2lam", 2, "644 KB")],
    sds: [sds("lam2lam", 4, "180 KB")],
    spec: [spec("lam2lam")],
    coa: [coa("lam2lam")],
    haz: [haz("lam2lam", 1)],
  },
  {
    productSlug: "wpcfix",
    code: "SO-WPC",
    hazard: { hazardous: true, label: "UN 1133 · Class 3" },
    category: "Wood & Laminate",
    chemistry: "Fast-tack clear adhesive",
    tds: [tds("wpcfix", 1, "144 KB")],
    sds: [sds("wpcfix", 4, "191 KB")],
    spec: [spec("wpcfix")],
    coa: [coa("wpcfix")],
    haz: [haz("wpcfix", 2)],
  },
  {
    productSlug: "hotmelt",
    code: "SO-HM",
    hazard: nonHaz,
    category: "Industrial",
    chemistry: "EVA & SIS hot melt",
    tds: [
      tds("hotmelt", 1, "147 KB", "EVA edge banding granules"),
      tds("hotmelt-psa-bls89", 1, "132 KB", "Hotmelt PSA-BLS89 labelling grade"),
    ],
    sds: [
      sds("hotmelt", 4, "178 KB", "EVA edge banding granules"),
      sds("hotmelt-psa-bls89", 4, "222 KB", "Hotmelt PSA-BLS89 labelling grade"),
    ],
    spec: [{ ...spec("hotmelt-psa-bls89", "Hotmelt PSA-BLS89 labelling grade"), size: "157 KB" }],
    coa: [{ ...coa("hotmelt-psa-bls89", "Hotmelt PSA-BLS89 labelling grade"), size: "157 KB" }],
    haz: [{ ...haz("hotmelt-psa-bls89", 1, "Hotmelt PSA-BLS89 labelling grade"), size: "131 KB" }],
  },
  {
    productSlug: "epoxy-resin",
    code: "SO-EPX",
    hazard: nonHaz,
    category: "Industrial",
    chemistry: "2K epoxy resin + hardener",
    tds: [tds("epoxy-resin", 1, "145 KB")],
    sds: [sds("epoxy-resin", 5, "197 KB")],
    spec: [spec("epoxy-resin")],
    coa: [coa("epoxy-resin")],
    haz: [haz("epoxy-resin", 2)],
  },
  {
    productSlug: "wood-to-laminate-spray-adhesive",
    code: "SO-LIS",
    hazard: { hazardous: true, label: "UN 1950 · Class 2.1" },
    category: "Spray",
    chemistry: "Synthetic rubber aerosol",
    tds: [tds("wood-to-laminate-spray-adhesive", 1, "368 KB")],
    sds: [sds("wood-to-laminate-spray-adhesive", 5, "197 KB")],
    spec: [spec("wood-to-laminate-spray-adhesive")],
    coa: [coa("wood-to-laminate-spray-adhesive")],
    haz: [haz("wood-to-laminate-spray-adhesive", 2)],
  },
];

export function documentsOf(entry: ProductDocuments) {
  return documentKinds.flatMap((meta) =>
    entry[meta.kind].map((file) => ({ ...meta, file })),
  );
}

export function getProductDocuments(slug: string) {
  return productDocuments.find((doc) => doc.productSlug === slug);
}
