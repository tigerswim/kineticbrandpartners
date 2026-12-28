import Image from "next/image";
import Link from "next/link";
import CalendlyButton from "@/components/CalendlyButton";

const ITEMS = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
];

export default function Nav({ active }: { active: string }) {
  return (
    <nav className="nav wrap" aria-label="Main">
      <Link href="/" className="nav-logo" aria-label="Kinetic Brand Partners, home">
        <Image src="/logos/kinetic-brand-partners-360.webp" alt="" width={180} height={73} priority />
      </Link>
      <ul>
        {ITEMS.map((it) => (
          <li key={it.href}>
            <Link href={it.href} aria-current={active === it.href ? "page" : undefined}>
              {it.label}
            </Link>
          </li>
        ))}
        <li>
          <CalendlyButton className="nav-cta">Book a call</CalendlyButton>
        </li>
      </ul>
    </nav>
  );
}
