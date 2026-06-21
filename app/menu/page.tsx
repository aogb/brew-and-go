import type { Metadata } from "next";
import { PageSection } from "@/components/PageSection";
import { MenuTicket } from "@/components/MenuTicket";
import { CategoryBadge } from "@/components/CategoryBadge";
import { CupIcon, IcedCupIcon, PastryIcon, SandwichIcon } from "@/components/icons";
import { getMenuItems, groupByCategory, categorySlug, CATEGORY_TONES } from "@/lib/menu";

export const metadata: Metadata = {
  title: "Menu — Brew & Go",
  description: "Espresso drinks, cold drinks, pastries, and sandwiches at Brew & Go.",
};

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  "Espresso Drinks": <CupIcon className="size-6" />,
  "Cold Drinks": <IcedCupIcon className="size-6" />,
  Pastries: <PastryIcon className="size-6" />,
  Sandwiches: <SandwichIcon className="size-6" />,
};

export default function MenuPage() {
  const groups = groupByCategory(getMenuItems());

  return (
    <>
      <PageSection className="pb-0 md:pb-0">
        <h1 className="font-display text-5xl text-espresso-900 md:text-6xl">Menu</h1>
        <p className="mt-3 max-w-md font-sans text-lg text-espresso-500">
          Specialty coffee, fresh pastries, and light lunches — order at the counter.
        </p>

        <nav className="mt-10 flex gap-8 overflow-x-auto pb-2 md:gap-12">
          {[...groups.keys()].map((category) => (
            <CategoryBadge
              key={category}
              href={`#${categorySlug(category)}`}
              label={category}
              tone={CATEGORY_TONES[category]}
              icon={CATEGORY_ICONS[category]}
            />
          ))}
        </nav>
      </PageSection>

      {[...groups.entries()].map(([category, items]) => (
        <PageSection key={category} id={categorySlug(category)}>
          <h2 className="font-display text-4xl text-espresso-900 md:text-5xl">{category}</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <MenuTicket key={item.name} item={item} tone={CATEGORY_TONES[category]} />
            ))}
          </div>
        </PageSection>
      ))}
    </>
  );
}
