import Link from "next/link";
import { navLinks } from "../lib/siteData";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          Fling To Ring Weddings
        </Link>
        <nav className="nav-scroll" aria-label="Main navigation">
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
