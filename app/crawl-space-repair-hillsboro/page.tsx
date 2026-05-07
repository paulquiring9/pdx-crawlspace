import ServicePage from "@/components/ServicePage";

export const metadata = {
  title: "Crawl Space Repair Hillsboro OR | PDX Crawlspace",
  description: "Crawl space repair in Hillsboro, Oregon for moisture control, vapor barriers, insulation, and crawl space odors.",
};

export default function Page() {
  return (
    <ServicePage
      title="Crawl Space Repair in Hillsboro"
      intro="Hillsboro homeowners often deal with crawl space moisture, damaged vapor barriers, insulation issues, and musty odors under older and newer homes alike."
      bullets={[
        "Wet crawl space soil",
        "Missing vapor barrier",
        "Damp or sagging insulation",
        "Musty smells",
        "Standing water",
        "Mold or mildew concerns"
]}
      serviceArea="Serving Hillsboro and nearby communities across Washington County."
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
