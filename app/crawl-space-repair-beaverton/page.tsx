import ServicePage from "@/components/ServicePage";

export const metadata = {
  title: "Crawl Space Repair Beaverton OR | PDX Crawlspace",
  description: "Crawl space repair in Beaverton, Oregon for vapor barriers, moisture, insulation, odors, and standing water.",
};

export default function Page() {
  return (
    <ServicePage
      title="Crawl Space Repair in Beaverton"
      intro="Beaverton homes can develop damp crawl spaces, damaged vapor barriers, wet insulation, and musty odors due to rain, soil moisture, and aging crawl space materials."
      bullets={[
        "Torn vapor barriers",
        "Musty crawl space smells",
        "Standing water",
        "Damp insulation",
        "Mold or mildew concerns",
        "Pest-related crawl space damage"
]}
      serviceArea="Serving Beaverton and nearby areas including Cedar Hills, Raleigh Hills, Aloha, and Portland\u2019s west side."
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
