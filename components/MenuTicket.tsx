import Image from "next/image";
import type { MenuItem } from "@/lib/menu";
import type { Tone } from "@/components/CategoryBadge";
import { CupIcon } from "@/components/icons";

const toneText: Record<Tone, string> = {
  olive: "text-olive-600",
  teal: "text-teal-600",
  rose: "text-rose-600",
  terracotta: "text-terracotta-600",
};

export function MenuTicket({ item, tone }: { item: MenuItem; tone: Tone }) {
  return (
    <article className="ticket flex w-full flex-col overflow-hidden p-5 pt-7">
      <div className="relative mb-4 aspect-square w-full overflow-hidden rounded-md bg-cream-100">
        {item.image ? (
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 80vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <CupIcon className="size-10 text-cream-400" />
          </div>
        )}
        {item.badge && (
          <span className="absolute right-2 top-2 rounded-pill bg-terracotta-100 px-2.5 py-1 font-mono-ticket text-[0.65rem] uppercase tracking-[0.08em] text-espresso-900 shadow-stamp">
            {item.badge}
          </span>
        )}
      </div>

      <h3 className="font-display text-2xl leading-tight text-espresso-900">{item.name}</h3>
      <p className="mt-1 line-clamp-2 font-sans text-sm leading-relaxed text-espresso-500">
        {item.description}
      </p>

      <div className="mt-3 flex items-baseline justify-between border-t border-cream-300 pt-3">
        <span className={`font-mono-ticket text-xs uppercase tracking-[0.08em] ${toneText[tone]}`}>
          {item.category}
        </span>
        <span className="font-mono-ticket text-base font-medium text-espresso-900">
          ${item.price}
        </span>
      </div>
    </article>
  );
}
