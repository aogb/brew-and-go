import fs from "fs";
import path from "path";
import { parseCsv } from "./csv";
import type { Tone } from "@/components/CategoryBadge";

export type Badge = "" | "Popular" | "House favorite";

export type MenuItem = {
  category: string;
  name: string;
  description: string;
  price: string;
  badge: Badge;
  image: string;
};

/**
 * Category -> badge tone. The design system's CategoryBadge spec defines
 * tones for Coffee/Cold brew/Tea/Bakery; this menu's actual categories are
 * Espresso Drinks/Cold Drinks/Pastries/Sandwiches, so Sandwiches reuses the
 * spec's otherwise-unused terracotta "tea" slot rather than adding a 5th hue.
 */
export const CATEGORY_TONES: Record<string, Tone> = {
  "Espresso Drinks": "olive",
  "Cold Drinks": "teal",
  Pastries: "rose",
  Sandwiches: "terracotta",
};

let cached: MenuItem[] | null = null;

export function getMenuItems(): MenuItem[] {
  if (cached) return cached;

  const csvPath = path.join(process.cwd(), "docs/design/menu-items.csv");
  const text = fs.readFileSync(csvPath, "utf-8");
  const rows = parseCsv(text);
  const [header, ...dataRows] = rows;

  cached = dataRows.map((row) => {
    const record = Object.fromEntries(header.map((key, i) => [key, row[i] ?? ""]));
    return {
      category: record.category,
      name: record.name,
      description: record.description,
      price: record.price,
      badge: (record.badge as Badge) || "",
      image: record.image || "",
    };
  });

  return cached;
}

export function getPopularItems(items: MenuItem[]): MenuItem[] {
  return items.filter((item) => item.badge === "Popular" || item.badge === "House favorite");
}

export function groupByCategory(items: MenuItem[]): Map<string, MenuItem[]> {
  const groups = new Map<string, MenuItem[]>();
  for (const item of items) {
    const existing = groups.get(item.category);
    if (existing) {
      existing.push(item);
    } else {
      groups.set(item.category, [item]);
    }
  }
  return groups;
}

export function categorySlug(category: string): string {
  return category.toLowerCase().replace(/\s+/g, "-");
}
