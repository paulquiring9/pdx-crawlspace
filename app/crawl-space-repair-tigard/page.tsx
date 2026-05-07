import ServicePage from "@/components/ServicePage";

export const metadata = {
  title: "Crawl Space Repair Tigard OR | PDX Crawlspace",
  description: "Crawl space repair in Tigard, Oregon for moisture, vapor barrier, standing water, and insulation problems.",
};

export default function Page() {
  return (
    <ServicePage
      title="Crawl Space Repair in Tigard"
      intro="Tigard homes can develop crawl space problems from moisture, aging vapor barriers, damp insulation, and standing water after heavy rain."
      bullets={[
        "Moisture under the home",
        "Damaged vapor barrier",
        "Cold floors",
        "Wet insulation",
        "Musty odors",
        "Standing water"
]}
      serviceArea="Serving Tigard, King City, Bull Mountain, Tualatin, and nearby areas."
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
