import type { Tone } from "@/components/CategoryBadge";

export type RecurringEvent = {
  slug: string;
  title: string;
  cadence: string;
  time: string;
  description: string;
  tone: Tone;
};

/**
 * Static, hand-authored — two fixed weekly fixtures, no CSV/CMS needed.
 * There's no dedicated events page in this site, so these cards need to
 * read as complete standing fixtures on their own, not a teaser.
 */
export const events: RecurringEvent[] = [
  {
    slug: "open-mic",
    title: "Open mic night",
    cadence: "Every Friday",
    time: "7:00 – 9:00 PM",
    description:
      "Grab a stool, plug in, or just listen. All instruments and skill levels welcome — sign-up sheet is on the counter from 6:30.",
    tone: "terracotta",
  },
  {
    slug: "coffee-tasting",
    title: "Coffee tasting",
    cadence: "Every Saturday",
    time: "9:00 – 11:00 AM",
    description:
      "A guided cup-through of whatever's new on the shelf — three origins, side by side, with our roaster talking through what makes each one different.",
    tone: "olive",
  },
];
