import Link from "next/link";
import { MAIN_NAV_ITEMS, SITE_CONFIG } from "@/lib/constants/site";

// Structural placeholder only — styling/design will be added later
export function Navbar() {
  return (
    <header>
      <nav aria-label="Main navigation">
        <Link href="/">{SITE_CONFIG.name}</Link>
        <ul>
          {MAIN_NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
        <Link href="/quote">Quote Cart</Link>
      </nav>
    </header>
  );
}
