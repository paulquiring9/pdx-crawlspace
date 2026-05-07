import ServicePage from "@/components/ServicePage";

export const metadata = {
  title: "Crawl Space Moisture Control Portland OR | PDX Crawlspace",
  description: "Crawl space moisture control in Portland for damp crawl spaces, humidity, odors, and water problems.",
};

export default function Page() {
  return (
    <ServicePage
      title="Crawl Space Moisture Control in Portland"
      intro="Moisture under a home can lead to odors, insulation damage, wood concerns, and long-term comfort issues. Portland homeowners often need a mix of vapor barrier, drainage, ventilation, and insulation solutions."
      bullets={[
        "Wet crawl space soil",
        "Condensation",
        "Musty smell inside the home",
        "Damp insulation",
        "High humidity",
        "Water entering after heavy rain"
]}
      serviceArea="Moisture control information for crawl spaces throughout Portland and the surrounding metro area."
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
                "href": "/crawl-space-repair-beaverton",
                "label": "Beaverton Crawl Space Repair"
        }
]}
    />
  );
}
