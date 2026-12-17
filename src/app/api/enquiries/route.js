import { NextResponse } from "next/server";
import { createEnquiry, getEnquiries } from "@/lib/cmsStore";
import { isAuthenticated } from "@/lib/auth";

export async function GET() {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const enquiries = await getEnquiries();
  return NextResponse.json({ enquiries });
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
    return NextResponse.json(
      { error: err.message || "Unable to save project enquiry." },
      { status: 500 }
    );
  }
}
