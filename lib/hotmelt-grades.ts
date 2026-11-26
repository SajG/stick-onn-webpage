export type HotmeltGrade = {
  name: string;
  /** File slug used for this grade's PDFs under /downloads */
  slug: string;
  colour: string;
  filler: "Unfilled" | "Semi-filled" | "Filled";
  viscosity: string;
  density?: string;
  softeningPoint: string;
  meltingRange: string;
  /** Hex used for the granule swatch */
  swatch: string;
};

export type HotmeltSegment = {
  id: string;
  title: string;
  method: string;
  application: string;
  material?: string;
  appliedSurface?: string;
  applicator: string;
  grades: HotmeltGrade[];
};

export const hotmeltSegments: HotmeltSegment[] = [
  {
    id: "manual-edge-banding",
    title: "Edge banding — manual",
    method: "Manual application",
    application: "Wood to PVC",
    material: "PVC edge band",
    appliedSurface: "Side (edge)",
    applicator: "Manual edge banding machine",
    grades: [
      {
        name: "Stick-Onn Hotmelt SMWT",
        slug: "hotmelt-smwt",
        colour: "Fully white transparent / watery white",
        filler: "Unfilled",
        viscosity: "18,000 ± 2,500 cP @ 160°C",
        density: "0.9 – 1.0 g/cm³",
        softeningPoint: "80 ± 5°C",
        meltingRange: "130 – 160°C",
        swatch: "#f4f6f7",
      },
      {
        name: "Stick-Onn Hotmelt SMSWT",
        slug: "hotmelt-smswt",
        colour: "Semi white transparent",
        filler: "Unfilled",
        viscosity: "18,500 ± 2,000 cP @ 160°C",
        density: "1.1 – 1.3 g/cm³",
        softeningPoint: "80 ± 5°C",
        meltingRange: "135 – 170°C",
        swatch: "#e9ecee",
      },
      {
        name: "Stick-Onn Hotmelt SMYT",
        slug: "hotmelt-smyt",
        colour: "Fully yellow transparent",
        filler: "Unfilled",
        viscosity: "19,000 ± 2,500 cP @ 160°C",
        density: "0.9 – 1.0 g/cm³",
        softeningPoint: "80 ± 5°C",
        meltingRange: "130 – 160°C",
        swatch: "#f2c879",
      },
      {
        name: "Stick-Onn Hotmelt SMSYT",
        slug: "hotmelt-smsyt",
        colour: "Semi yellow transparent",
        filler: "Unfilled",
        viscosity: "19,500 ± 2,500 cP @ 160°C",
        density: "1.1 – 1.3 g/cm³",
        softeningPoint: "80 ± 5°C",
        meltingRange: "140 – 180°C",
        swatch: "#ecd9a6",
      },
      {
        name: "Stick-Onn Hotmelt SMFW",
        slug: "hotmelt-smfw",
        colour: "Frosty white",
        filler: "Filled",
        viscosity: "25,000 ± 2,500 cP @ 170°C",
        density: "1.2 – 1.5 g/cm³",
        softeningPoint: "85 ± 5°C",
        meltingRange: "160 – 180°C",
        swatch: "#c9cdd1",
      },
    ],
  },
  {
    id: "auto-edge-banding",
    title: "Edge banding — automatic / throughfeed",
    method: "Auto / throughfeed application",
    application: "Wood to PVC",
    material: "PVC edge band",
    appliedSurface: "Side (edge)",
    applicator: "Automatic / throughfeed edge banding machine",
    grades: [
      {
        name: "Stick-Onn Hotmelt SAWT",
        slug: "hotmelt-sawt",
        colour: "Fully white transparent / watery white",
        filler: "Unfilled",
        viscosity: "40,000 ± 10,000 cP @ 190°C",
        density: "1.0 – 1.2 g/cm³",
        softeningPoint: "90 ± 5°C",
        meltingRange: "170 – 190°C",
        swatch: "#f4f6f7",
      },
      {
        name: "Stick-Onn Hotmelt SAYT",
        slug: "hotmelt-sayt",
        colour: "Fully yellow transparent",
        filler: "Unfilled",
        viscosity: "45,000 ± 10,000 cP @ 190°C",
        density: "1.0 – 1.2 g/cm³",
        softeningPoint: "95 ± 5°C",
        meltingRange: "170 – 190°C",
        swatch: "#f2c879",
      },
      {
        name: "Stick-Onn Hotmelt SAFW",
        slug: "hotmelt-safw",
        colour: "Frosty white",
        filler: "Filled",
        viscosity: "50,000 ± 15,000 cP @ 190°C",
        density: "1.3 – 1.35 g/cm³",
        softeningPoint: "100 ± 5°C",
        meltingRange: "180 – 210°C",
        swatch: "#c9cdd1",
      },
      {
        name: "Stick-Onn Hotmelt SASYT",
        slug: "hotmelt-sasyt",
        colour: "Semi yellow transparent",
        filler: "Semi-filled",
        viscosity: "80,000 ± 15,000 cP @ 200°C",
        density: "1.1 – 1.3 g/cm³",
        softeningPoint: "105 ± 5°C",
        meltingRange: "180 – 210°C",
        swatch: "#ecd9a6",
      },
    ],
  },
  {
    id: "pocket-spring-mattress",
    title: "Pocket spring mattress",
    method: "Nozzle spray application",
    application: "Pocket spring mattress assembly",
    applicator: "Nozzle spray applicator",
    grades: [
      {
        name: "Stick-Onn Hotmelt SMT-01",
        slug: "hotmelt-smt-01",
        colour: "Matt yellow transparent",
        filler: "Unfilled",
        viscosity: "2,500 ± 500 cP @ 150°C",
        softeningPoint: "75 ± 5°C",
        meltingRange: "130 – 160°C",
        swatch: "#efd9a0",
      },
    ],
  },
];

/** Product code printed on every grade document, e.g. SO-HM-SAYT */
export function gradeCode(grade: HotmeltGrade) {
  return `SO-HM-${grade.name.replace("Stick-Onn Hotmelt ", "")}`;
}

export function gradeDocuments(grade: HotmeltGrade) {
  const base = "/downloads";
  return [
    { short: "TDS", title: "Technical Data Sheet", href: `${base}/tds/${grade.slug}-tds.pdf` },
    { short: "MSDS", title: "Material Safety Data Sheet", href: `${base}/sds/${grade.slug}-sds.pdf` },
    { short: "Spec", title: "Specification & Composition", href: `${base}/spec/${grade.slug}-spec.pdf` },
    { short: "COA", title: "Certificate of Analysis (specimen)", href: `${base}/coa/${grade.slug}-coa.pdf` },
    {
      short: "Non-Haz",
      title: "Hazardous / Non-Hazardous Declaration",
      href: `${base}/haz/${grade.slug}-haz-declaration.pdf`,
    },
  ];
}

export const allHotmeltGrades = hotmeltSegments.flatMap((segment) =>
  segment.grades.map((grade) => ({ ...grade, segment })),
);
