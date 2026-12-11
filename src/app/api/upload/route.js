import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const MIME_BY_EXT = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
};
const MAX_BYTES = 10 * 1024 * 1024; // 10MB
const MAX_INLINE_BYTES = 2 * 1024 * 1024; // 2MB fallback for read-only hosts

export async function POST(request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!file || typeof file === "string") {
      return NextResponse.json(
        { error: "No image file provided." },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Image exceeds 10MB limit." },
        { status: 400 }
      );
    }

    const origName = String(file.name || "image.jpg");
    const ext = path.extname(origName).toLowerCase();
    const mimeType = MIME_BY_EXT[ext];
    if (!mimeType) {
      return NextResponse.json(
        { error: "Unsupported format. Upload JPG, PNG, WebP, or AVIF." },
        { status: 400 }
      );
    }

    const baseName = path
      .basename(origName, ext)
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 48);

    const buffer = Buffer.from(await file.arrayBuffer());

    try {
      if (!fs.existsSync(UPLOAD_DIR)) {
        fs.mkdirSync(UPLOAD_DIR, { recursive: true });
      }
      const filename = `${baseName || "studio"}-${Date.now()}${ext}`;
      const destPath = path.join(UPLOAD_DIR, filename);
      fs.writeFileSync(destPath, buffer);
      return NextResponse.json({ url: `/uploads/${filename}` }, { status: 201 });
    } catch {
      if (buffer.length > MAX_INLINE_BYTES) {
        return NextResponse.json(
          {
            error:
              "Read-only hosting detected. Please keep uploaded images under 2MB or select a preset studio photo.",
          },
          { status: 400 }
        );
      }
      const dataUrl = `data:${mimeType};base64,${buffer.toString("base64")}`;
      return NextResponse.json({ url: dataUrl }, { status: 201 });
    }
  } catch {
    return NextResponse.json(
      { error: "Failed to upload image." },
      { status: 500 }
    );
  }
}
