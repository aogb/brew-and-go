import type { Metadata } from "next";
import Image from "next/image";
import { PageSection } from "@/components/PageSection";
import { CupIcon, PastryIcon, DoorIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "About — Brew & Go",
  description: "The story behind Brew & Go, a neighborhood coffee shop in Austin, Texas.",
};

// Founders' names and bio details below are fictional/placeholder, written
// for warmth per the brief — swap in the real story before launch.
export default function AboutPage() {
  return (
    <>
      <section className="relative flex h-72 w-full items-end overflow-hidden md:h-96">
        <Image
          src="/images/about/banner.webp"
          alt="The Brew & Go counter and seating area"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/80 to-espresso-900/10" aria-hidden />
        <h1 className="relative mx-auto w-full max-w-6xl px-6 pb-8 font-display text-5xl text-cream-50 md:text-6xl">
          About Brew &amp; Go
        </h1>
      </section>

      <PageSection className="grid grid-cols-1 gap-10 md:grid-cols-[18rem_1fr] md:items-start">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md">
          <Image
            src="/images/about/founders.webp"
            alt="Ana Reyes and Sam Whitaker, the owners of Brew & Go"
            fill
            sizes="(min-width: 768px) 18rem, 80vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="font-mono-ticket text-xs uppercase tracking-[0.08em] text-terracotta-600">
            Ana Reyes &amp; Sam Whitaker, owners
          </p>
          <h2 className="mt-2 font-display text-3xl text-espresso-900 md:text-4xl">
            Two regulars who never left.
          </h2>

          <div className="mt-6 flex flex-col gap-5 font-sans text-base leading-relaxed text-espresso-700">
            <p>
              Brew &amp; Go started on the corner of Live Oak and 2nd, in a
              building that used to be a hardware store — you can still see
              the old paint ghosted on the brick if you look on your way in.
              Ana grew up three streets over and used to walk past it every
              morning on her way to the bus stop, always saying that
              somebody ought to put a coffee shop there.
            </p>
            <p>
              She finally did, in 2017, with Sam — who she met the way half
              this neighborhood seems to meet each other: in line for coffee
              somewhere else, arguing about which roaster actually does the
              best Ethiopian. Ana had spent a few years sourcing green
              coffee for a roastery in Houston; Sam had spent about as long
              touring with a band and baking sourdough in the off-months to
              pay rent. Between the two of them, the menu wrote itself.
            </p>
            <p>
              That's really the whole idea behind Brew &amp; Go — coffee
              worth slowing down for, food worth showing up early for, in a
              room that doesn't mind if you stay all afternoon. We're not
              trying to be fast. We're trying to be worth the stop.
            </p>
            <p>
              The Friday open mic started almost by accident, the first
              winter we were open — Sam brought an amp in "just in case"
              one slow Friday, and somebody's cousin asked to play three
              songs. Five years later it's the loudest, fullest night of
              our week. Saturday morning tastings came from Ana's side of
              the counter: she missed the cupping sessions from her old
              job, so now she runs a small one for anyone who wants to come
              taste three coffees side by side and argue about which one's
              best.
            </p>
          </div>
        </div>
      </PageSection>

      <PageSection className="bg-cream-100">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="flex size-14 items-center justify-center rounded-stamp bg-olive-100 text-olive-600 shadow-stamp">
              <CupIcon className="size-6" />
            </span>
            <h3 className="font-display text-xl text-espresso-900">Locally roasted</h3>
            <p className="max-w-[14rem] font-sans text-sm text-espresso-500">
              Beans roasted twenty minutes from the counter you're standing at.
            </p>
          </div>
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="flex size-14 items-center justify-center rounded-stamp bg-rose-100 text-rose-600 shadow-stamp">
              <PastryIcon className="size-6" />
            </span>
            <h3 className="font-display text-xl text-espresso-900">Baked daily</h3>
            <p className="max-w-[14rem] font-sans text-sm text-espresso-500">
              Nothing on the pastry case is older than this morning.
            </p>
          </div>
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="flex size-14 items-center justify-center rounded-stamp bg-teal-100 text-teal-600 shadow-stamp">
              <DoorIcon className="size-6" />
            </span>
            <h3 className="font-display text-xl text-espresso-900">Open door</h3>
            <p className="max-w-[14rem] font-sans text-sm text-espresso-500">
              Stay for a minute or stay all afternoon — there's no rush here.
            </p>
          </div>
        </div>
      </PageSection>
    </>
  );
}
