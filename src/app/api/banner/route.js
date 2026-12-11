import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAuthenticated } from "@/lib/auth";
import { getBanner, updateBanner } from "@/lib/cmsStore";

export async function GET() {
  const banner = await getBanner();
  return NextResponse.json({ banner });
}

export async function PUT(request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const allowedFields = [
      "eyebrow",
      "headlineLine1",
      "headlineItalic",
      "supportingText",
      "ctaPrimaryText",
      "ctaSecondaryText",
      "image",
    ];
    const updates = {};
    for (const key of allowedFields) {
      if (typeof body?.[key] === "string") {
        updates[key] = body[key].trim();
      }
    }

    if (!updates.headlineLine1 || !updates.supportingText) {
      return NextResponse.json(
        { error: "Headline and supporting text are required." },
        { status: 400 }
      );
    }

    const banner = await updateBanner(updates);
    revalidatePath("/");
    return NextResponse.json({ banner });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to update banner." },
      { status: 400 }
    );
  }
}
