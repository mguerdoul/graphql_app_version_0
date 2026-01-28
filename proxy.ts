import { NextRequest, NextResponse, userAgent } from "next/server";

const BLOCKED_COUNTRIES = ["AL", "BD", "IN", "MA", "PK", "TN"]; // THE LIST OF BLOCKED COUNTRIES

export function proxy(req: NextRequest) {
  // fetch(`${req.nextUrl.origin}/api/log`, {
  //   method: "POST",
  //   headers: { "content-type": "application/json" },
  //   body: JSON.stringify(req),
  // });
  const { device, isBot } = userAgent(req);
  const data_req = { req, device, isBot };

  console.log(data_req);
  const country = req.headers.get("x-vercel-ip-country") || "";
  if (isBot || device.type === "bot" || BLOCKED_COUNTRIES.includes(country)) {
    return NextResponse.redirect(`${req.nextUrl}`);
  } else {
    const is_pinterest = req.nextUrl.searchParams.get("pi");
    const utm_source = req.nextUrl.searchParams.get("utm_source");

    let response: NextResponse;
    if (is_pinterest === "1" || utm_source === "pinterest") {
      response = NextResponse.redirect(
        `https://www.wiltonrotary.com/posts/${req.nextUrl.pathname.split("/").pop()}?utm_source=${is_pinterest === "1" ? "pinterest" : utm_source}`,
      );
    } else {
      response = NextResponse.redirect(req.nextUrl.origin);
    }

    response.cookies.set({
      name: "from_pinterest",
      value: is_pinterest === "1" || utm_source === "pinterest" ? "1" : "0",
      path: "/",
      httpOnly: false, // important if you want it in the browser
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });

    return response;
  }
}

export const config = {
  matcher: "/posts/:path*",
};
