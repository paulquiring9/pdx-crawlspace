import ServicePage from "@/components/ServicePage";

export const metadata = {
  title: "Crawl Space Repair Portland OR | PDX Crawlspace",
  description: "Crawl space repair in Portland, Oregon for moisture, vapor barriers, insulation, standing water, and crawl space odors.",
};

export default function Page() {
  return (
    <ServicePage
      title="Crawl Space Repair in Portland, Oregon"
      intro="Portland homes often deal with damp crawl spaces, musty odors, insulation problems, and moisture buildup. PDX Crawlspace helps homeowners understand common crawl space repair options and connect with help for moisture-related issues."
      bullets={[
        "Musty crawl space odors",
        "Damaged or missing vapor barrier",
        "Standing water under the home",
        "Sagging or wet insulation",
        "Signs of mold or mildew",
        "Pest and moisture concerns"
]}
      serviceArea="Service information for Portland and nearby areas including Beaverton, Hillsboro, Tigard, Lake Oswego, Tualatin, and Gresham."
      related={[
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
        },
        {
                "href": "/crawl-space-repair-beaverton",
                "label": "Beaverton Crawl Space Repair"
        }
]}
    />
  );
}
