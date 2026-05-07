export const metadata = {
  title: "Contact PDX Crawlspace | Portland Crawl Space Repair",
  description:
    "Contact PDX Crawlspace for crawl space repair, vapor barrier, moisture control, and encapsulation help in Portland and surrounding areas.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-4xl font-bold">Contact PDX Crawlspace</h1>
      <p className="mt-6 text-lg leading-8 text-slate-600">
        Need help with crawl space moisture, standing water, vapor barrier, insulation, or encapsulation issues? Request service information for the Portland metro area.
      </p>
      <div className="mt-10 rounded-2xl border border-slate-200 p-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Phone</p>
        <a href="tel:+15035551234" className="mt-2 block text-3xl font-bold">(503) 555-1234</a>
        <p className="mt-8 text-sm font-semibold uppercase tracking-wide text-slate-500">Service Area</p>
        <p className="mt-2 text-slate-600">
          Portland metro area, including Beaverton, Hillsboro, Tigard, Tualatin, Lake Oswego, Gresham, and surrounding communities.
        </p>
      </div>
    </main>
  );
}
