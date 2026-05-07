import ServicePage from "@/components/ServicePage";

export const metadata = {
  title: "Crawl Space Repair Tualatin OR | PDX Crawlspace",
  description: "Crawl space repair in Tualatin, Oregon for vapor barriers, moisture, insulation, and standing water issues.",
};

export default function Page() {
  return (
    <ServicePage
      title="Crawl Space Repair in Tualatin"
      intro="Tualatin crawl spaces can be affected by ground moisture, rain, damaged vapor barriers, wet insulation, and musty odors under the home."
      bullets={[
        "Ground moisture",
        "Torn vapor barrier",
        "Standing water",
        "Damp insulation",
        "Musty odors",
        "Crawl space humidity"
]}
      serviceArea="Serving Tualatin, Sherwood, Tigard, Lake Oswego, and nearby areas."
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
