import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionCookieValue,
  isAdminAuthenticated,
  validateAdminCredentials,
} from "@/lib/admin-auth";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({ authenticated });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      username?: string;
      password?: string;
    };
    const username = (body.username ?? "").trim();
    const password = body.password ?? "";

    if (!validateAdminCredentials(username, password)) {
      return NextResponse.json(
        { authenticated: false, error: "Invalid username/email or password." },
        { status: 401 }
      );
    }

    const isHttps =
      request.nextUrl.protocol === "https:" ||
      request.headers.get("x-forwarded-proto") === "https";

    const session = createAdminSessionCookieValue(username);
    const response = NextResponse.json({ authenticated: true });
    response.cookies.set(ADMIN_COOKIE_NAME, session.value, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: session.maxAgeSeconds,
      secure: isHttps,
    });
    return response;
  } catch {
    return NextResponse.json(
      { authenticated: false, error: "Invalid request." },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.delete(ADMIN_COOKIE_NAME);
  return response;
}
