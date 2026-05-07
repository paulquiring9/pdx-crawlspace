import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/crawl-space-repair-portland", label: "Portland" },
  { href: "/vapor-barrier-installation-portland", label: "Vapor Barriers" },
  { href: "/crawl-space-encapsulation-portland", label: "Encapsulation" },
  { href: "/crawl-space-repair-beaverton", label: "Beaverton" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-5 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight">PDX Crawlspace</Link>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-slate-700">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-slate-950">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
