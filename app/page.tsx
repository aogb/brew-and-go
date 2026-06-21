import { Hero } from "@/components/Hero";
import { PageSection } from "@/components/PageSection";
import { MenuTicket } from "@/components/MenuTicket";
import { EventCard } from "@/components/EventCard";
import { ReserveTableButton } from "@/components/ReserveTableButton";
import { LinkButton } from "@/components/Button";
import { getMenuItems, getPopularItems, CATEGORY_TONES } from "@/lib/menu";
import { events } from "@/lib/events";

export default function Home() {
  const popularItems = getPopularItems(getMenuItems());

  return (
    <>
      <Hero />

      <PageSection>
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-4xl text-espresso-900 md:text-5xl">
            Customer favorites
          </h2>
        </div>
        <p className="mt-2 max-w-md font-sans text-base text-espresso-500">
          The drinks and bites our regulars order on repeat.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popularItems.map((item) => (
            <MenuTicket key={item.name} item={item} tone={CATEGORY_TONES[item.category]} />
          ))}
        </div>

        <LinkButton variant="ghost" href="/menu" className="mt-8">
          See full menu →
        </LinkButton>
      </PageSection>

      <PageSection className="bg-cream-100">
        <h2 className="font-display text-4xl text-espresso-900 md:text-5xl">
          Happening at Brew &amp; Go
        </h2>
        <p className="mt-2 max-w-md font-sans text-base text-espresso-500">
          Two standing weekly traditions — same time, every week.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {events.map((event) => (
            <EventCard key={event.slug} event={event} />
          ))}
        </div>
      </PageSection>

      <PageSection className="flex flex-col items-center gap-5 text-center">
        <h2 className="font-display text-3xl text-espresso-900 md:text-4xl">
          Planning a visit?
        </h2>
        <p className="max-w-md font-sans text-base text-espresso-500">
          Reserve a table and we&rsquo;ll have it ready for you.
        </p>
        <ReserveTableButton />
      </PageSection>
    </>
  );
}
