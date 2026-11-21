import { site, type TileId } from "@/content/site";
import { isEarlyBird } from "./dates";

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
  /** Price of the priced courses (MTH101/MTH102). Null when none is selected. */
  price: number | null;
  /** Selected courses with no confirmed price yet (MTH103), e.g. "MTH103". */
  onRequest: string | null;
  prices: PriceInfo;
  whatsappUrl: string;
};

/** Selection → price → message → WhatsApp link (CONTENT.md §3.6, plus MTH103 asking for its price). */
export function buildEnquiry(selected: readonly TileId[], now: number): Enquiry {
  const tiles = site.builder.tiles.filter((tile) => selected.includes(tile.id));
  const priced = tiles.filter((tile) => tile.kind === "course" && tile.priced !== false);
  const unpriced = tiles.filter((tile) => tile.kind === "course" && tile.priced === false).map((tile) => tile.inMessage);
  const extras = tiles.filter((tile) => tile.kind === "extra").map((tile) => tile.inMessage);
  const prices = getPrices(now);
  const t = site.builder.templates;
  const extrasText = extras.length ? fill(t.extrasInCourses, { list: list(extras) }) : "";
  const pricedText = priced.length >= 2 ? t.bothCourses : (priced[0]?.inMessage ?? "");

  let message: string = t.none;
  let price: number | null = null;

  if (priced.length > 0) {
    price = priced.length >= 2 ? prices.both : prices.perCourse;
    if (unpriced.length === 0) {
      message = fill(t.courses, { courses: pricedText, priceLabel: prices.label, price: naira(price), extras: extrasText });
    } else {
      // e.g. "…register for both MTH101 and MTH102, and MTH103 … price of ₦15,000 for both MTH101 and MTH102.
      // … Could you tell me the price for MTH103? What are the next steps?"
      message = fill(t.courses, {
        courses: `${pricedText}${priced.length >= 2 ? "," : ""} and ${list(unpriced)}`,
        priceLabel: prices.label,
        price: naira(price) + fill(t.pricedFor, { list: pricedText.replace(/^both /, "") }),
        extras: extrasText + fill(t.askPrice, { list: list(unpriced) }),
      });
    }
  } else if (unpriced.length > 0) {
    message = fill(t.askOnly, { courses: list(unpriced), extras: extrasText });
  } else if (extras.length > 0) {
    message = fill(t.extrasOnly, { extras: list(extras) });
  }

  return {
    message,
    price,
    onRequest: unpriced.length ? list(unpriced) : null,
    prices,
    whatsappUrl: whatsappLink(message),
  };
}

export function whatsappLink(message: string) {
  return `${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
