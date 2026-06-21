import Link from "next/link";
import { ReserveTableButton } from "@/components/ReserveTableButton";
import { MenuIcon } from "@/components/icons";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
];

export function NavBar() {
  return (
    <header className="flex h-20 w-full items-center justify-between border-b border-cream-400 bg-cream-200 px-6 md:px-8">
      <Link href="/" className="font-display text-2xl font-semibold text-espresso-900">
        Brew &amp; Go
      </Link>

      <nav className="hidden gap-8 font-sans text-sm font-medium text-espresso-700 md:flex">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="transition-colors hover:text-espresso-900">
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        <div className="hidden md:inline-flex">
          <ReserveTableButton />
        </div>

        <details className="relative md:hidden">
          <summary className="flex size-11 list-none items-center justify-center rounded-pill text-espresso-900 [&::-webkit-details-marker]:hidden">
            <MenuIcon className="size-6" />
          </summary>
          <nav className="absolute right-0 top-14 z-10 flex w-48 flex-col gap-1 rounded-md bg-cream-50 p-3 font-sans text-sm font-medium text-espresso-700 shadow-lift">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-sm px-3 py-2 transition-colors hover:bg-cream-100 hover:text-espresso-900"
              >
                {link.label}
              </Link>
            ))}
            <div className="px-3 py-2">
              <ReserveTableButton className="w-full" />
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}
