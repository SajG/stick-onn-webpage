import type { FaqItem } from "@/lib/types";
import {
  allHotmeltGrades,
  gradeCode,
  type HotmeltGrade,
  type HotmeltSegment,
} from "@/lib/hotmelt-grades";

export const HOTMELT_GRADES_PATH = "/hot-melt-grades";

export function gradePath(grade: Pick<HotmeltGrade, "slug">) {
  return `${HOTMELT_GRADES_PATH}/${grade.slug}`;
}

/** Short label without the "Stick-Onn Hotmelt " prefix, e.g. "SAYT" */
export function gradeShort(grade: Pick<HotmeltGrade, "name">) {
  return grade.name.replace("Stick-Onn Hotmelt ", "");
}

type SegmentContent = {
  /** Short name used in headings, e.g. "Manual edge banding" */
  label: string;
  /** Used in titles: "for Manual Edge Banding Machines" */
  forPhrase: string;
  /** OG / sidebar image */
  image: string;
  imageAlt: string;
  /** False when no packaging photo specific to this segment exists */
  showImage: boolean;
  useSentence: string;
  areas: string[];
  substrates: string[];
  steps: string[];
  seriesNote: string;
};

export const segmentContent: Record<string, SegmentContent> = {
  "manual-edge-banding": {
    label: "Manual edge banding",
    forPhrase: "for Manual Edge Banding Machines",
    image: "/images/products/hotmelt-manual-30kg.png",
    imageAlt: "Stick-Onn hot melt adhesive 30 kg bag for manual edge banding",
    showImage: true,
    useSentence:
      "bonding PVC edge band to plywood, MDF and particle board on manual and semi-automatic edge banding machines",
    areas: [
      "PVC edge band on plywood, MDF and particle board",
      "Modular furniture, kitchen and wardrobe panels",
      "Carpentry workshops and small furniture units",
      "Manual and handheld edge banding machines",
    ],
    substrates: ["Plywood", "MDF", "Particle board", "PVC edge band"],
    steps: [
      "Keep panels and edge band clean, dry, dust-free and at room temperature (above 18°C).",
      "Load clean granules into the glue pot and set the temperature within the grade's melting range.",
      "Apply an even film to the panel edge and press the edge band on immediately with the pressure rollers.",
      "Trim and scrape once the glue line has cooled. Never exceed 210°C or leave molten glue idle for long.",
    ],
    seriesNote:
      "SM-series grades run at a lower viscosity (18,000–25,000 cP) and lower temperatures, so they flow and wet out well at the slower feed speeds of manual machines.",
  },
  "auto-edge-banding": {
    label: "Automatic / throughfeed edge banding",
    forPhrase: "for Automatic & Throughfeed Edge Banders",
    image: "/images/products/hotmelt-throughfeed-30kg.png",
    imageAlt: "Stick-Onn hot melt adhesive 30 kg bag for throughfeed edge banding",
    showImage: true,
    useSentence:
      "bonding PVC edge band to plywood, MDF and particle board on automatic and throughfeed edge banding lines",
    areas: [
      "PVC edge band on plywood, MDF and particle board",
      "Modular furniture, kitchen and wardrobe panel lines",
      "OEM furniture factories and panel processors",
      "Automatic and throughfeed edge banding machines",
    ],
    substrates: ["Plywood", "MDF", "Particle board", "PVC edge band"],
    steps: [
      "Keep panels and edge band clean, dry, dust-free and at room temperature (above 18°C).",
      "Load clean granules into the glue pot and set the temperature within the grade's melting range.",
      "Match feed speed and pressure-roller settings to the grade; the higher viscosity holds the edge firmly at line speed.",
      "Trim, scrape and buff after the glue line has cooled. Never exceed 210°C or leave molten glue idle for long.",
    ],
    seriesNote:
      "SA-series grades have a higher viscosity (40,000–80,000 cP) and higher heat resistance, giving strong green tack and edge holding at the faster feed speeds of automatic lines.",
  },
  "pocket-spring-mattress": {
    label: "Pocket spring mattress",
    forPhrase: "for Pocket Spring Mattress Assembly",
    image: "/images/products/hotmelt-1kg.png",
    imageAlt: "Stick-Onn hot melt adhesive granules",
    showImage: false,
    useSentence: "assembling pocket spring mattress units by nozzle spray",
    areas: [
      "Pocket spring mattress units",
      "Bonding pocket spring rows together",
      "Mattress and bedding manufacturing lines",
      "Nozzle spray hot melt applicators",
    ],
    substrates: ["Pocket spring rows", "Non-woven fabric"],
    steps: [
      "Keep pocket spring units and fabric clean and dry.",
      "Set the melt tank, hose and spray nozzle within 130–160°C.",
      "Spray through the nozzle onto the pocket spring rows and join them while the adhesive is molten.",
      "Top up with fresh granules regularly; do not hold molten adhesive idle for long periods.",
    ],
    seriesNote:
      "A low-viscosity grade (2,500 cP) that atomises evenly through spray nozzles for consistent bonding of pocket spring rows.",
  },
};

type GradeContent = {
  highlight: string;
  summary: string;
  bestFor: string[];
};

export const gradeContent: Record<string, GradeContent> = {
  "hotmelt-smwt": {
    highlight: "Crystal-clear glue line for white and light edge bands",
    summary:
      "Stick-Onn Hotmelt SMWT is a watery-white, fully transparent unfilled grade. The glue line all but disappears on white, off-white and light pastel edge bands, which makes it the first choice for premium white and high-gloss furniture made on manual edge banders.",
    bestFor: ["White and off-white PVC edge band", "High-gloss and light pastel panels", "Visible edges on premium furniture"],
  },
  "hotmelt-smswt": {
    highlight: "Semi-white clarity with a wider melting range",
    summary:
      "Stick-Onn Hotmelt SMSWT is a semi-white transparent unfilled grade with a broad 135–170°C working window. It gives a clean, light glue line on white and light-coloured edge band and tolerates temperature variation on older manual machines.",
    bestFor: ["White and light-coloured edge band", "Machines with less precise temperature control", "General modular furniture work"],
  },
  "hotmelt-smyt": {
    highlight: "Yellow transparent grade for wood tones",
    summary:
      "Stick-Onn Hotmelt SMYT is a fully yellow transparent unfilled grade. Its warm colour blends into wood-grain, teak, walnut and other darker edge bands, giving a near-invisible glue line on manual edge banding machines.",
    bestFor: ["Wood-grain and darker PVC edge band", "Teak, walnut and oak finishes", "Kitchen and wardrobe shutters"],
  },
  "hotmelt-smsyt": {
    highlight: "Semi-yellow all-rounder up to 180°C",
    summary:
      "Stick-Onn Hotmelt SMSYT is a semi-yellow transparent unfilled grade with a 140–180°C melting range. It suits mid-tone and wood-grain edge bands and gives a little more heat headroom on manual machines that run hotter.",
    bestFor: ["Mid-tone and wood-grain edge band", "Manual machines running at higher temperatures", "Everyday furniture production"],
  },
  "hotmelt-smfw": {
    highlight: "Economical filled grade with an opaque white line",
    summary:
      "Stick-Onn Hotmelt SMFW is a frosty-white filled grade. The mineral filler gives higher density, good gap filling and an economical, opaque white glue line, which is ideal for solid-colour and white edge bands where cost per metre matters.",
    bestFor: ["Solid-colour and white edge band", "Cost-sensitive volume production", "Panels with slightly uneven edges"],
  },
  "hotmelt-sawt": {
    highlight: "Clear glue line at throughfeed line speeds",
    summary:
      "Stick-Onn Hotmelt SAWT is a watery-white, fully transparent unfilled grade for automatic and throughfeed edge banders. It combines a crystal-clear glue line on white and light edge band with the green strength needed at production line speeds.",
    bestFor: ["White and high-gloss edge band on auto lines", "Premium modular furniture factories", "Visible edges that need a clear line"],
  },
  "hotmelt-sayt": {
    highlight: "Yellow transparent grade for automatic lines",
    summary:
      "Stick-Onn Hotmelt SAYT is a fully yellow transparent unfilled grade for automatic and throughfeed edge banders. Its warm tone hides the glue line on wood-grain and darker edge bands, with a 95°C softening point for good heat resistance.",
    bestFor: ["Wood-grain and darker edge band on auto lines", "Kitchen and wardrobe panel production", "OEM furniture factories"],
  },
  "hotmelt-safw": {
    highlight: "High-strength filled grade for volume production",
    summary:
      "Stick-Onn Hotmelt SAFW is a frosty-white filled grade for automatic and throughfeed edge banders. With a 100°C softening point and 180–210°C working range, it delivers strong edge holding, good gap filling and economical coverage on high-volume lines.",
    bestFor: ["Solid-colour and white edge band", "High-volume panel processing", "Panels that need gap filling"],
  },
  "hotmelt-sasyt": {
    highlight: "Highest heat resistance in the range",
    summary:
      "Stick-Onn Hotmelt SASYT is a semi-yellow, semi-filled grade with the highest viscosity (80,000 cP) and softening point (105°C) in the Stick-Onn range. It is built for demanding automatic lines where edges must stay put through heat, transport and humid conditions.",
    bestFor: ["Demanding throughfeed lines", "Furniture exposed to heat and humidity", "Thicker and stiffer PVC edge band"],
  },
  "hotmelt-smt-01": {
    highlight: "Low-viscosity spray grade for pocket springs",
    summary:
      "Stick-Onn Hotmelt SMT-01 is a matt-yellow transparent unfilled grade designed for nozzle spray. Its low 2,500 cP viscosity atomises evenly, bonding pocket spring rows quickly and cleanly on mattress assembly lines.",
    bestFor: ["Pocket spring mattress units", "Nozzle spray applicators", "Bedding and mattress factories"],
  },
};

export type GradeWithSegment = HotmeltGrade & { segment: HotmeltSegment };

export function getGrade(slug: string): GradeWithSegment | undefined {
  return allHotmeltGrades.find((grade) => grade.slug === slug);
}

export function gradeSpecRows(grade: GradeWithSegment) {
  const seg = grade.segment;
  return [
    { label: "Grade", value: grade.name },
    { label: "Product code", value: gradeCode(grade) },
    { label: "Type", value: "EVA hot melt granules" },
    { label: "Colour", value: grade.colour },
    { label: "Filled / unfilled", value: grade.filler },
    { label: "Viscosity", value: grade.viscosity.replace("@", "at") },
    ...(grade.density ? [{ label: "Density", value: grade.density }] : []),
    { label: "Softening point", value: grade.softeningPoint },
    { label: "Melting / application range", value: grade.meltingRange },
    ...(seg.appliedSurface ? [{ label: "Applied surface", value: seg.appliedSurface }] : []),
    { label: "Application", value: seg.application },
    ...(seg.material ? [{ label: "Material", value: seg.material }] : []),
    { label: "Applicator", value: seg.applicator },
    { label: "Solid content", value: "100% (solvent-free)" },
    { label: "Pack size", value: "30 kg bag" },
    { label: "Shelf life", value: "12 months from manufacture, in original packing" },
  ];
}

export function gradeFaqs(grade: GradeWithSegment): FaqItem[] {
  const short = gradeShort(grade);
  const seg = segmentContent[grade.segment.id];
  return [
    {
      question: `What is ${grade.name} used for?`,
      answer: `${grade.name} is an EVA hot melt adhesive for ${seg.useSentence}. It is ${grade.colour.toLowerCase()} in colour and ${grade.filler.toLowerCase()}.`,
    },
    {
      question: `What temperature should I set for ${grade.name}?`,
      answer: `Set the glue pot within ${grade.meltingRange}. ${grade.name} has a softening point of ${grade.softeningPoint} and a viscosity of ${grade.viscosity}. Never exceed 210°C — overheating darkens the adhesive and weakens the bond.`,
    },
    {
      question: `Is ${grade.name} hazardous for transport?`,
      answer: `No. ${grade.name} (code ${gradeCode(grade)}) is not classified as dangerous goods for road, rail, sea or air transport and is not classified as hazardous under GHS. The Haz / Non-Haz declaration and MSDS can be downloaded from this page.`,
    },
    {
      question: `What pack size is ${short} supplied in, and how do I order?`,
      answer: `${grade.name} is supplied in 30 kg bags with pan-India delivery from Synergy Bonding Solutions, Pune. WhatsApp +91 90210 86995 or use the quote form for bulk pricing and samples.`,
    },
  ];
}
