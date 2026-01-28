import { decode } from "he";

export const htmlToText = (html: string) => {
  if (typeof window === "undefined") return "";

  const doc = new DOMParser().parseFromString(html, "text/html");
  return doc.body.textContent || "";
};

export const stripHtml = (html: string) => {
  if (!html) return "";
  return html
    .replace(/<\/?[^>]+(>|$)/g, "")
    .replace(/&hellip;/g, "...")
    .replace(/&nbsp;/g, " ")
    .trim();
};

export const cleanExcerpt = (html: string) => {
  if (!html) return "";

  return decode(html.replace(/<\/?[^>]+(>|$)/g, ""))
    .replace(/\s+/g, " ")
    .trim();
};

export const capitalizeFirstChar = (str: string) =>
  str ? str[0].toUpperCase() + str.slice(1) : "";


const BLOCKED_BOTS = [
  'bot',
  'pinterestbot',
  'crawler',
  'spider',
  'crawling',
  'pinterest',
  'googlebot',
  'bingbot',
  'yandex',
  'duckduckbot',
  'ahrefsbot',
  'semrushbot',
  'mj12bot',
  'dotbot',
]

export function isBlockedBot(ua: string) {
  const lowerUA = ua.toLowerCase()
  return BLOCKED_BOTS.some(bot => lowerUA.includes(bot))
}