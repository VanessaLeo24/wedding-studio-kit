import Link from "next/link";

import { siteConfig } from "@/config/site";
import { Container } from "./container";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Packages", href: "/#packages" },
];

export function Navbar() {
  return (
    <header className="border-b border-brand-border">
      <Container className="flex flex-col items-center gap-3 py-5 sm:flex-row sm:justify-between">
        <Link href="/" className="text-center sm:text-left">
          <span className="block font-display text-3xl font-semibold">{siteConfig.name}</span>

          <span
            className="
            block text-[10px] uppercase tracking-[0.22em] text-brand-muted
          "
          >
            Wedding planning & organizing
          </span>
        </Link>

        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-6">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="
                    inline-flex min-h-11 items-center
                    text-sm text-brand-muted
                    transition-colors
                    hover:text-brand-text
                  "
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
