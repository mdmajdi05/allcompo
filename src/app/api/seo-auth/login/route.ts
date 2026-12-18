import { NextResponse } from "next/server";
import {
  SEO_SESSION_COOKIE,
  createSeoSessionToken,
  isSeoAuthConfigured,
  verifySeoCredentials,
} from "@/features/seo-details/lib/seo-auth";

export async function POST(request: Request) {
  if (!isSeoAuthConfigured()) {
    return NextResponse.json(
      {
        error:
          "SEO_DASHBOARD_EMAIL and SEO_DASHBOARD_PASSWORD are not configured in environment variables.",
      },
      { status: 503 }
    );
  }

  let body: { email?: unknown; password?: unknown };
  try {
    body = (await request.json()) as { email?: unknown; password?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!verifySeoCredentials(email, password)) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  const token = createSeoSessionToken(email);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SEO_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 12 * 60 * 60,
  });

  return response;
}
