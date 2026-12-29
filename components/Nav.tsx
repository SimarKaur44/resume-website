"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Nav() {
  const path = usePathname();
  if (path === "/") return null;
  return (
    <nav className="nav" aria-label="Main">
      <Link href="/" className="nav-home">Simarpreet Kaur</Link>
      <div>
        {[["/", "Home"], ["/research", "Research"], ["/industry", "Industry"]].map(([href, label]) => (
          <Link key={href} href={href} aria-current={(href === "/" ? path === "/" : path.startsWith(href)) ? "page" : undefined}>{label}</Link>
        ))}
      </div>
    </nav>
  );
}
