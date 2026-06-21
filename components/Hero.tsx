import Image from "next/image";
import { LinkButton } from "@/components/Button";
import { ReserveTableButton } from "@/components/ReserveTableButton";

export function Hero() {
  return (
    <section className="relative flex min-h-[32rem] w-full items-center overflow-hidden md:min-h-[40rem]">
      <Image
        src="/images/hero/hero.webp"
        alt="Warm light over the espresso counter at Brew & Go"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-espresso-900/80 via-espresso-900/50 to-espresso-900/10"
        aria-hidden
      />

      <div className="relative mx-auto w-full max-w-6xl px-6">
        <div className="max-w-md">
          <p className="font-mono-ticket text-xs uppercase tracking-[0.08em] text-terracotta-400">
            Open today &middot; 6am – 7pm
          </p>
          <h1 className="mt-3 font-display text-5xl font-black leading-[1.05] text-cream-50 md:text-6xl">
            Coffee, pastries, and a seat by the window.
          </h1>
          <p className="mt-4 font-sans text-lg leading-relaxed text-cream-200">
            Specialty coffee and scratch-baked food in the middle of the
            neighborhood — stay for a minute, or stay for the afternoon.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ReserveTableButton />
            <LinkButton variant="secondary" href="/menu" className="border-cream-50 text-cream-50 hover:bg-cream-50/10">
              View menu
            </LinkButton>
          </div>
          <hr className="perf-divider mt-6 w-24 border-cream-200/50" />
        </div>
      </div>
    </section>
  );
}
