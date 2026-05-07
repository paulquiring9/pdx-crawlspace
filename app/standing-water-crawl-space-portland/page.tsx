import ServicePage from "@/components/ServicePage";

export const metadata = {
  title: "Standing Water in Crawl Space Portland OR | PDX Crawlspace",
  description: "Help for standing water in Portland crawl spaces, drainage problems, wet soil, and crawl space moisture issues.",
};

export default function Page() {
  return (
    <ServicePage
      title="Standing Water in Crawl Space in Portland"
      intro="Standing water under a home should be taken seriously. It can point to drainage problems, grading issues, plumbing leaks, or failed moisture control in the crawl space."
      bullets={[
        "Pooling water under home",
        "Wet crawl space soil",
        "Drainage problems",
        "Musty odors",
        "Water after heavy rain",
        "Moisture-damaged insulation"
]}
      serviceArea="Standing water crawl space information for homeowners in Portland, Beaverton, Hillsboro, Lake Oswego, Tigard, and nearby areas."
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
