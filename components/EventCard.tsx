import type { RecurringEvent } from "@/lib/events";

const toneBg: Record<RecurringEvent["tone"], string> = {
  olive: "bg-olive-600",
  teal: "bg-teal-600",
  rose: "bg-rose-600",
  terracotta: "bg-terracotta-600",
};

export function EventCard({ event }: { event: RecurringEvent }) {
  return (
    <article className="ticket relative overflow-hidden p-6 pt-8">
      <span className={`absolute left-0 top-0 h-full w-1.5 ${toneBg[event.tone]}`} aria-hidden />
      <p className="font-mono-ticket text-xs uppercase tracking-[0.08em] text-espresso-500">
        {event.cadence} &middot; {event.time}
      </p>
      <h3 className="mt-2 font-display text-2xl text-espresso-900">{event.title}</h3>
      <p className="mt-2 font-sans text-sm leading-relaxed text-espresso-500">
        {event.description}
      </p>
    </article>
  );
}
