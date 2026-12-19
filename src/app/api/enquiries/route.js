import { NextResponse } from "next/server";
import { createEnquiry, getEnquiries } from "@/lib/cmsStore";
import { isAuthenticated } from "@/lib/auth";

export async function GET() {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const enquiries = await getEnquiries();
    return NextResponse.json({ enquiries });
  } catch (err) {
    console.error("MongoDB getEnquiries error:", err.message);
    return NextResponse.json(
      { error: "Unable to load enquiries from MongoDB Atlas right now." },
      { status: 503 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (!body?.fullName?.trim() || !body?.email?.trim() || !body?.phone?.trim()) {
      return NextResponse.json(
        { error: "Name, email, and phone number are required." },
        { status: 400 }
      );
    }
    const enquiry = await createEnquiry(body);
    return NextResponse.json({ enquiry }, { status: 201 });
  } catch (err) {
    console.error(
      "MongoDB createEnquiry error (verify Atlas Network Access allows 0.0.0.0/0 and cluster is active):",
      err.message
    );
    const isConnectionIssue =
      /ssl|tls|server selection|timed out|etimedout|esockettimedout|querysrv|enotfound|eai_again|econnrefused|mongodb_uri/i.test(
        err.message || ""
      );
    return NextResponse.json(
      {
        error: isConnectionIssue
          ? "Our online enquiry database is temporarily unreachable. Please send your brief directly via WhatsApp or Email below—our studio will respond promptly."
          : err.message || "Unable to save project enquiry.",
      },
      { status: isConnectionIssue ? 503 : 500 }
    );
  }
}
