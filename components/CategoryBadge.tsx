import type { ReactNode } from "react";

export type Tone = "olive" | "teal" | "rose" | "terracotta";

const tones: Record<Tone, string> = {
  olive: "bg-olive-100 text-olive-600",
  teal: "bg-teal-100 text-teal-600",
  rose: "bg-rose-100 text-rose-600",
  terracotta: "bg-terracotta-100 text-terracotta-600",
};

export function CategoryBadge({
  icon,
  label,
  tone,
  href,
}: {
  icon: ReactNode;
  label: string;
  tone: Tone;
  href: string;
}) {
  return (
    <a href={href} className="group flex flex-col items-center gap-2">
      <span
        className={`flex size-14 items-center justify-center rounded-stamp shadow-stamp transition-transform duration-150 group-hover:scale-105 ${tones[tone]}`}
      >
        {icon}
      </span>
      <span className="font-mono-ticket text-xs uppercase tracking-[0.08em] text-espresso-700 whitespace-nowrap">
        {label}
      </span>
    </a>
  );
}
