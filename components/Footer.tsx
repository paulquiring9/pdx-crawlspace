import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 md:grid-cols-3">
        <div>
          <h2 className="font-bold">PDX Crawlspace</h2>
          <p className="mt-3 text-sm text-slate-600">
            Crawl space repair, moisture control, vapor barrier, and encapsulation information for Portland-area homeowners.
          </p>
        </div>
        <div>
          <h3 className="font-semibold">Services</h3>
          <div className="mt-3 grid gap-2 text-sm text-slate-600">
            <Link href="/vapor-barrier-installation-portland">Vapor Barrier Installation</Link>
            <Link href="/crawl-space-encapsulation-portland">Encapsulation</Link>
            <Link href="/crawl-space-moisture-control-portland">Moisture Control</Link>
            <Link href="/crawl-space-insulation-portland">Insulation</Link>
          </div>
        </div>
        <div>
          <h3 className="font-semibold">Areas</h3>
          <div className="mt-3 grid gap-2 text-sm text-slate-600">
            <Link href="/crawl-space-repair-portland">Portland</Link>
            <Link href="/crawl-space-repair-beaverton">Beaverton</Link>
            <Link href="/crawl-space-repair-hillsboro">Hillsboro</Link>
            <Link href="/crawl-space-repair-lake-oswego">Lake Oswego</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
