import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sub text-sm">
        <p>
          {site.full} · {site.locality}, {site.region}, {site.country}
        </p>
        <p>{site.tagline}</p>
        <div className="flex gap-4">
          {site.socials.map((social) => (
            <a key={social.href} href={social.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
              {social.label}
            </a>
          ))}
        </div>
      </div>
      <p className="mt-8 text-center text-sub text-xs">
        © {new Date().getFullYear()} {site.full}. All rights reserved.
      </p>
    </footer>
  );
}
