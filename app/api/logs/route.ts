import { NextRequest, NextResponse } from "next/server";
// import { db } from "@/utils/firebase-admin";

// export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  //   const log = await req.json();

  //   await db.collection("request_logs").add({
  //     ...log,
  //     createdAt: new Date(),
  //   });

  return NextResponse.json({ ok: true });
}
