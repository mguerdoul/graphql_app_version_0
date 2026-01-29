import { NextRequest, NextResponse, userAgent } from "next/server";
import { cookies } from "next/headers";
import { isBlockedBot } from "./utils/functions";

const BLOCKED_COUNTRIES = ["DZ", "BD", "IN", "MA", "PK", "TN"]; // THE LIST OF BLOCKED COUNTRIES

const BLOCKED_BOTS = [
  "bot",
  "pinterestbot",
  "crawler",
  "spider",
  "crawling",
  "pinterest",
  "googlebot",
  "bingbot",
  "yandex",
  "duckduckbot",
  "ahrefsbot",
  "semrushbot",
  "mj12bot",
  "dotbot",
];

export async function proxy(req: NextRequest) {
  const cookiesStore = await cookies();
  const { device, isBot } = userAgent(req);
  const data_req = { req, device, isBot };
  const redirectUrl =
    process.env.WP_REDIRECT_URL || "https://www.wiltonrotary.com";

  const userAgentString = req.headers.get("user-agent") || "";
  const isAblockedBot = isBlockedBot(userAgentString, BLOCKED_BOTS);
  const cookiesValue = cookiesStore.get("x_pinsource")?.value || "0";

  console.log(data_req);
  console.log("user agent:", userAgentString);
  console.log("blocked bot:", isBlockedBot(userAgentString, BLOCKED_BOTS));
  console.log("list bots:", BLOCKED_BOTS);

  if (cookiesValue === "1") {
    return NextResponse.redirect(
      `${redirectUrl}/posts/${req.nextUrl.pathname.split("/").pop()}?utm_source="pinterest"`,
    );
  }
  console.log(process.env.WP_ENDPOINT);

  // console.log(data_req);

  const country = req.headers.get("x-vercel-ip-country") || "";
  if (isBot || BLOCKED_COUNTRIES.includes(country) || isAblockedBot) {
    cookiesStore.set({
      name: "x_pinsource",
      value: isBot || BLOCKED_COUNTRIES.includes(country) ? "0" : "1",
      path: "/",
      httpOnly: false, // important if you want it in the browser
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });
    return NextResponse.next();
  } else {
    const is_pinterest = req.nextUrl.searchParams.get("pi");
    const utm_source = req.nextUrl.searchParams.get("utm_source") || "";
    const checked_visitor = req.nextUrl.searchParams.get("chk_vstr");

    if (
      is_pinterest === "1" &&
      checked_visitor === "2026" &&
      !BLOCKED_COUNTRIES.includes(country)
    ) {
      cookiesStore.set({
        name: "x_pinsource",
        value: "1",
        path: "/",
        httpOnly: false, // important if you want it in the browser
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 30, // 30 days
      });
      return NextResponse.redirect(
        `${redirectUrl}/posts/${req.nextUrl.pathname.split("/").pop()}?utm_source=${is_pinterest === "1" ? "pinterest" : utm_source}`,
      );
    } else {
      return NextResponse.next();
    }
  }
}

export const config = {
  matcher: "/posts/:path*",
};
