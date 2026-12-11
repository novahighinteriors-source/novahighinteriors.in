import { NextResponse } from "next/server";
import { createEnquiry } from "@/lib/cmsStore";
import { isAuthenticated } from "@/lib/auth";
import { getMongoDb, hasMongoUri } from "@/lib/mongodb";

export async function GET() {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!hasMongoUri()) {
    return NextResponse.json({ enquiries: [] });
  }
  const db = await getMongoDb();
  const docs = await db
    .collection("enquiries")
    .find({})
    .sort({ createdAt: -1 })
    .limit(50)
    .toArray();
  const enquiries = docs.map(({ _id, ...rest }) => ({
    id: String(_id),
    ...rest,
  }));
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
