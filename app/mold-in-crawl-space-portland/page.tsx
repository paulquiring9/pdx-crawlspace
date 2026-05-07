import ServicePage from "@/components/ServicePage";

export const metadata = {
  title: "Mold in Crawl Space Portland OR | PDX Crawlspace",
  description: "Information for mold in Portland crawl spaces, musty odors, moisture sources, and vapor barrier issues.",
};

export default function Page() {
  return (
    <ServicePage
      title="Mold in Crawl Space in Portland"
      intro="Mold or mildew in a crawl space is usually connected to excess moisture. Homeowners often first notice musty smells, damp insulation, staining on wood, or visible growth under the home."
      bullets={[
        "Musty odors",
        "Visible growth on wood",
        "Damp crawl space air",
        "Wet insulation",
        "Poor vapor barrier coverage",
        "Standing water or high humidity"
]}
      serviceArea="Mold and crawl space moisture information for Portland-area homeowners."
      related={[
        {
                "href": "/crawl-space-repair-portland",
                "label": "Portland Crawl Space Repair"
        },
        {
                "href": "/vapor-barrier-installation-portland",
                "label": "Vapor Barrier Installation"
        },
        {
                "href": "/crawl-space-encapsulation-portland",
                "label": "Encapsulation"
        },
        {
                "href": "/crawl-space-moisture-control-portland",
                "label": "Moisture Control"
        }
]}
    />
  );
}
