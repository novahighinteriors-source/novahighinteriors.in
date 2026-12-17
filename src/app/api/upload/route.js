import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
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
const MAX_INLINE_BYTES = 2 * 1024 * 1024;

function hasCloudinaryConfig() {
  return Boolean(
    process.env.CLOUDINARY_URL ||
      (process.env.CLOUDINARY_CLOUD_NAME &&
        process.env.CLOUDINARY_API_KEY &&
        process.env.CLOUDINARY_API_SECRET)
  );
}

function uploadBufferToCloudinary(buffer, baseName) {
  if (
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
  ) {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
      secure: true,
    });
  } else {
    cloudinary.config({ secure: true });
  }

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "novahighinteriors/cms",
        public_id: `${baseName || "studio"}-${Date.now()}`,
        resource_type: "image",
        overwrite: false,
      },
      (error, result) => {
        if (error || !result) {
          reject(error || new Error("Cloudinary upload returned empty result."));
          return;
        }
        resolve(result);
      }
    );
    stream.end(buffer);
  });
}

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

    // Primary: Upload directly to Cloudinary CDN
    if (hasCloudinaryConfig()) {
      const result = await uploadBufferToCloudinary(buffer, baseName);
      return NextResponse.json(
        {
          url: result.secure_url,
          publicId: result.public_id,
          provider: "cloudinary",
        },
        { status: 201 }
      );
    }

    // Fallback when Cloudinary env vars are not present
    try {
      if (!fs.existsSync(UPLOAD_DIR)) {
        fs.mkdirSync(UPLOAD_DIR, { recursive: true });
      }
      const filename = `${baseName || "studio"}-${Date.now()}${ext}`;
      const destPath = path.join(UPLOAD_DIR, filename);
      fs.writeFileSync(destPath, buffer);
      return NextResponse.json(
        { url: `/uploads/${filename}`, provider: "local" },
        { status: 201 }
      );
    } catch {
      if (buffer.length > MAX_INLINE_BYTES) {
        return NextResponse.json(
          {
            error:
              "Read-only hosting without Cloudinary detected. Keep images under 2MB.",
          },
          { status: 400 }
        );
      }
      const dataUrl = `data:${mimeType};base64,${buffer.toString("base64")}`;
      return NextResponse.json(
        { url: dataUrl, provider: "inline" },
        { status: 201 }
      );
    }
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || "Failed to upload image." },
      { status: 500 }
    );
  }
}
