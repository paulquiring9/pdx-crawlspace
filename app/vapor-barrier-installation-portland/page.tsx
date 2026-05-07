import ServicePage from "@/components/ServicePage";

export const metadata = {
  title: "Vapor Barrier Installation Portland OR | PDX Crawlspace",
  description: "Vapor barrier installation in Portland crawl spaces for moisture control and ground vapor protection.",
};

export default function Page() {
  return (
    <ServicePage
      title="Vapor Barrier Installation in Portland"
      intro="A crawl space vapor barrier helps limit ground moisture from entering the underside of a home. In Portland\u2019s wet climate, old, torn, or missing vapor barriers are one of the most common crawl space problems homeowners find."
      bullets={[
        "Missing vapor barrier",
        "Torn plastic sheeting",
        "Damp soil in crawl space",
        "Musty odors",
        "Moisture on wood framing",
        "Dirty or exposed crawl space floor"
]}
      serviceArea="Vapor barrier information for homeowners in Portland, Beaverton, Hillsboro, Tigard, Lake Oswego, and nearby communities."
      related={[
        {
                "href": "/crawl-space-repair-portland",
                "label": "Portland Crawl Space Repair"
        },
        {
                "href": "/crawl-space-encapsulation-portland",
                "label": "Encapsulation"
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
