import ServicePage from "@/components/ServicePage";

export const metadata = {
  title: "Crawl Space Repair Lake Oswego OR | PDX Crawlspace",
  description: "Crawl space repair in Lake Oswego, Oregon for moisture control, vapor barriers, insulation, and encapsulation.",
};

export default function Page() {
  return (
    <ServicePage
      title="Crawl Space Repair in Lake Oswego"
      intro="Lake Oswego homeowners often want crawl spaces kept dry, clean, and protected from moisture. Common issues include damp soil, torn vapor barriers, old insulation, and musty odors."
      bullets={[
        "Damaged vapor barriers",
        "Musty crawl spaces",
        "Moisture concerns",
        "Wet insulation",
        "Standing water",
        "Encapsulation questions"
]}
      serviceArea="Serving Lake Oswego, West Linn, Tigard, Tualatin, and nearby Portland metro communities."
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
