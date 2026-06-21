import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-espresso-900 text-cream-100">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-12 md:flex-row md:justify-between md:py-16">
        <div className="max-w-xs">
          <p className="font-display text-2xl text-cream-50">Brew &amp; Go</p>
          <p className="mt-3 font-sans text-sm leading-relaxed text-cream-200">
            A neighborhood coffee counter for specialty coffee, scratch
            pastries, and a place to sit for a while.
          </p>
        </div>

        <div>
          <p className="font-mono-ticket text-xs uppercase tracking-[0.08em] text-terracotta-400">
            Visit
          </p>
          <address className="mt-3 font-sans text-sm leading-relaxed text-cream-200 not-italic">
            214 Live Oak Street<br />
            Austin, TX 78704
          </address>
          <p className="mt-3 font-sans text-sm text-cream-200">(512) 555-0148</p>
        </div>

        <div>
          <p className="font-mono-ticket text-xs uppercase tracking-[0.08em] text-terracotta-400">
            Hours
          </p>
          <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 font-sans text-sm text-cream-200">
            <dt>Mon – Fri</dt>
            <dd>6:00 AM – 7:00 PM</dd>
            <dt>Saturday</dt>
            <dd>7:00 AM – 7:00 PM</dd>
            <dt>Sunday</dt>
            <dd>7:00 AM – 3:00 PM</dd>
          </dl>
        </div>

        <div>
          <p className="font-mono-ticket text-xs uppercase tracking-[0.08em] text-terracotta-400">
            Menu
          </p>
          <nav className="mt-3 flex flex-col gap-1 font-sans text-sm text-cream-200">
            <Link href="/" className="transition-colors hover:text-cream-50">Home</Link>
            <Link href="/menu" className="transition-colors hover:text-cream-50">Menu</Link>
            <Link href="/about" className="transition-colors hover:text-cream-50">About</Link>
          </nav>
        </div>
      </div>

      <div className="border-t border-espresso-700/60 px-6 py-4">
        <p className="font-sans text-xs text-cream-300">
          &copy; {new Date().getFullYear()} Brew &amp; Go. Photos via Pexels.
        </p>
      </div>
    </footer>
  );
}
