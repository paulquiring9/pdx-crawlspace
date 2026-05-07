import ServicePage from "@/components/ServicePage";

export const metadata = {
  title: "Crawl Space Insulation Portland OR | PDX Crawlspace",
  description: "Crawl space insulation in Portland for cold floors, damp insulation, and under-home comfort issues.",
};

export default function Page() {
  return (
    <ServicePage
      title="Crawl Space Insulation in Portland"
      intro="Crawl space insulation helps improve comfort and energy performance, but damp or damaged insulation can create problems. Many Portland-area homes need old insulation removed, replaced, or paired with better moisture control."
      bullets={[
        "Cold floors",
        "Wet insulation",
        "Sagging insulation",
        "Rodent-damaged insulation",
        "Musty crawl space smells",
        "Moisture problems under the home"
]}
      serviceArea="Crawl space insulation information for Portland homeowners and nearby suburbs."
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
