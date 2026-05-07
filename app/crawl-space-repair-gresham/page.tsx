import ServicePage from "@/components/ServicePage";

export const metadata = {
  title: "Crawl Space Repair Gresham OR | PDX Crawlspace",
  description: "Crawl space repair in Gresham, Oregon for moisture control, vapor barriers, crawl space odors, and insulation.",
};

export default function Page() {
  return (
    <ServicePage
      title="Crawl Space Repair in Gresham"
      intro="Gresham homeowners may notice crawl space moisture, musty smells, insulation problems, and vapor barrier issues, especially after wet weather."
      bullets={[
        "Musty odors",
        "Damp crawl space soil",
        "Missing vapor barrier",
        "Wet insulation",
        "Standing water",
        "Mold or mildew concerns"
]}
      serviceArea="Serving Gresham, Troutdale, Fairview, east Portland, and surrounding areas."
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
