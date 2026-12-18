import { NextResponse } from "next/server";
import { SEO_SESSION_COOKIE } from "@/features/seo-details/lib/seo-auth";

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SEO_SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
