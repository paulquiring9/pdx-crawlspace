import ServicePage from "@/components/ServicePage";

export const metadata = {
  title: "Crawl Space Encapsulation Portland OR | PDX Crawlspace",
  description: "Crawl space encapsulation in Portland for moisture control, sealed crawl spaces, and healthier home protection.",
};

export default function Page() {
  return (
    <ServicePage
      title="Crawl Space Encapsulation in Portland"
      intro="Crawl space encapsulation is a more complete moisture-control approach that typically involves sealing exposed ground, walls, vents, and problem areas to help keep the crawl space cleaner and drier."
      bullets={[
        "Persistent dampness",
        "High crawl space humidity",
        "Mold or mildew concerns",
        "Old vapor barrier failure",
        "Cold floors above crawl space",
        "Musty indoor air"
]}
      serviceArea="Crawl space encapsulation information for Portland-area homeowners and nearby suburbs."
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
                "href": "/crawl-space-moisture-control-portland",
                "label": "Moisture Control"
        },
        {
                "href": "/crawl-space-repair-beaverton",
                "label": "Beaverton Crawl Space Repair"
        }
]}
    />
  );
}
