import { site, nav } from "@/lib/site";

export default function Nav() {
  return (
    <nav className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-12 border-b pb-6">
      <a href="/" className="text-2xl font-bold tracking-tight">
        {site.full}
      </a>
      <div className="flex gap-6 text-sm font-medium">
        {nav.map((item) => (
          <a key={item.href} href={item.href} className="hover:underline">
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
