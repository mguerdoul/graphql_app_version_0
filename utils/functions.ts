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

export function isBlockedBot(ua: string, list_of_bots: string[]): boolean {
  const lowerUA = ua.toLowerCase();
  return list_of_bots.some((bot) => lowerUA.includes(bot));
}
