import { landingPages } from "@/lib/landing-pages-data";
import { LongFormLandingTemplate } from "@/components/long-form-landing-template";
import { HotmeltGradeSelector } from "@/components/hotmelt-grade-selector";
import { createPageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

const SLUG = "hot-melt-adhesive-manufacturer";
const page = landingPages.find((p) => p.slug === SLUG);

export const metadata = page
  ? createPageMetadata({
      title: page.seoTitle,
      description: page.seoDescription,
      path: `/${SLUG}`,
      keywords: page.keywords,
      images: ["/images/products/hotmelt-1kg.png"],
    })
  : {};

export default function HotMeltAdhesiveManufacturerPage() {
  if (!page) notFound();
  return (
    <LongFormLandingTemplate
      page={page}
      afterRange={
        <HotmeltGradeSelector
          title="Stick-Onn Hotmelt grades"
          intro="Ten EVA hot melt grades for manual edge banders, automatic throughfeed lines and pocket spring mattress assembly. Pick the applicator, then match the granule colour to your edge band for an invisible glue line."
        />
      }
    />
  );
}
