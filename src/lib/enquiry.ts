import { site, type TileId } from "@/content/site";
import { isEarlyBird } from "./countdown";

/** ₦15,000 — always formatted the same on server and client. */
export function naira(amount: number) {
  return `₦${amount.toLocaleString("en-US")}`;
}

export type PriceInfo = {
  earlyBird: boolean;
  /** "Early Bird" or "normal" (used inside the message). */
  label: string;
  both: number;
  perCourse: number;
};

export function getPrices(now: number): PriceInfo {
  const earlyBird = isEarlyBird(now);
  const p = earlyBird ? site.pricing.earlyBird : site.pricing.normal;
  const t = site.builder.templates;
  return { earlyBird, label: earlyBird ? t.earlyBirdLabel : t.normalLabel, both: p.both, perCourse: p.perCourse };
}

/** "a", "a and b", "a, b and c" */
function list(items: string[]) {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");

export type Enquiry = {
  message: string;
  /** Null when no course is selected. */
  price: number | null;
  prices: PriceInfo;
  whatsappUrl: string;
};

/** Selection → price → message → WhatsApp link (CONTENT.md §3.6). */
export function buildEnquiry(selected: readonly TileId[], now: number): Enquiry {
  const tiles = site.builder.tiles.filter((tile) => selected.includes(tile.id));
  const courses = tiles.filter((tile) => tile.kind === "course");
  const extras = tiles.filter((tile) => tile.kind === "extra").map((tile) => tile.inMessage);
  const prices = getPrices(now);
  const t = site.builder.templates;

  let message: string = t.none;
  let price: number | null = null;

  if (courses.length > 0) {
    price = courses.length >= 2 ? prices.both : prices.perCourse;
    message = fill(t.courses, {
      courses: courses.length >= 2 ? t.bothCourses : courses[0].inMessage,
      priceLabel: prices.label,
      price: naira(price),
      extras: extras.length ? fill(t.extrasInCourses, { list: list(extras) }) : "",
    });
  } else if (extras.length > 0) {
    message = fill(t.extrasOnly, { extras: list(extras) });
  }

  return { message, price, prices, whatsappUrl: whatsappLink(message) };
}

export function whatsappLink(message: string) {
  return `${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
