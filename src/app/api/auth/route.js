import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  getAuthenticatedEmail,
  updateSingleAdminPassword,
  verifyAdminCredentials,
} from "@/lib/auth";

export async function GET() {
  const email = await getAuthenticatedEmail();
  return NextResponse.json({
    authenticated: Boolean(email),
    email: email || null,
  });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const email = String(body?.email || "").trim().toLowerCase();
    const password = String(body?.password || "");

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email address and password are required." },
        { status: 400 }
      );
    }

    const ok = await verifyAdminCredentials(email, password);
    if (!ok) {
      return NextResponse.json(
        { error: "Invalid email address or password." },
        { status: 401 }
      );
    }

    const isHttps =
      request.headers.get("x-forwarded-proto") === "https" ||
      new URL(request.url).protocol === "https:";
    const token = createSessionToken(email);
    const response = NextResponse.json({ authenticated: true, email });
    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch {
    return NextResponse.json(
      { error: "Unable to process sign-in request." },
      { status: 400 }
    );
  }
}

export async function PUT(request) {
  const email = await getAuthenticatedEmail();
  if (!email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const result = await updateSingleAdminPassword(
      body?.currentPassword,
      body?.newPassword
    );
    return NextResponse.json({ updated: true, email: result.email });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Unable to update password." },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false, email: null });
  response.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}
