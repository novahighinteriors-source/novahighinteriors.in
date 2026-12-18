import { getMongoDb, hasMongoUri } from "@/lib/mongodb";
import { DEFAULT_HERO_IMAGE, resolveSafeImage } from "@/data/studioData";

const DEFAULT_BANNER = {
  eyebrow: "Nova High Interiors · Noida & Delhi NCR Design Studio",
  headlineLine1: "Spaces Designed",
  headlineItalic: "To Be Remembered.",
  supportingText:
    "We create timeless interiors where architecture, craftsmanship and everyday living come together.",
  ctaPrimaryText: "Explore Our Projects",
  ctaSecondaryText: "Start a Conversation",
  image: DEFAULT_HERO_IMAGE,
  updatedAt: "2026-12-09T00:00:00.000Z",
};

export function normalizeSlug(input) {
  return String(input || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function sanitizePostDoc(doc) {
  if (!doc) return null;
  const { _id, ...rest } = doc;
  return {
    ...rest,
    image: resolveSafeImage(rest.image, DEFAULT_HERO_IMAGE),
  };
}

async function requireMongoDb() {
  if (!hasMongoUri()) {
    throw new Error("MONGODB_URI is not configured.");
  }
  return getMongoDb();
}

export async function getBanner() {
  if (!hasMongoUri()) {
    return { ...DEFAULT_BANNER };
  }
  try {
    const db = await getMongoDb();
    const settingsCol = db.collection("site_settings");
    const doc = await settingsCol.findOne({ _id: "hero_banner" });
    if (!doc) {
      const seeded = { _id: "hero_banner", ...DEFAULT_BANNER };
      await settingsCol.insertOne(seeded);
      return { ...DEFAULT_BANNER };
    }
    const { _id, ...banner } = doc;
    return {
      ...DEFAULT_BANNER,
      ...banner,
      image: resolveSafeImage(banner.image, DEFAULT_HERO_IMAGE),
    };
  } catch (err) {
    console.error("MongoDB getBanner error:", err.message);
    return { ...DEFAULT_BANNER };
  }
}

export async function updateBanner(updates) {
  const db = await requireMongoDb();
  const settingsCol = db.collection("site_settings");
  const existingDoc = await settingsCol.findOne({ _id: "hero_banner" });
  const existing = existingDoc
    ? (() => {
        const { _id, ...rest } = existingDoc;
        return rest;
      })()
    : { ...DEFAULT_BANNER };

  const merged = {
    ...existing,
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  await settingsCol.updateOne(
    { _id: "hero_banner" },
    { $set: merged },
    { upsert: true }
  );
  return merged;
}

export async function getPosts() {
  if (!hasMongoUri()) {
    return [];
  }
  try {
    const db = await getMongoDb();
    const docs = await db
      .collection("posts")
      .find({})
      .sort({ createdAt: -1, updatedAt: -1 })
      .toArray();
    return docs.map(sanitizePostDoc);
  } catch (err) {
    console.error("MongoDB getPosts error:", err.message);
    return [];
  }
}

export async function getPostBySlug(slug) {
  if (!hasMongoUri()) {
    return null;
  }
  try {
    const db = await getMongoDb();
    const doc = await db.collection("posts").findOne({ slug });
    return sanitizePostDoc(doc);
  } catch (err) {
    console.error("MongoDB getPostBySlug error:", err.message);
    return null;
  }
}

export async function createPost(payload) {
  const db = await requireMongoDb();
  const slug = normalizeSlug(payload.slug || payload.title);
  if (!slug) {
    throw new Error("A valid post title or slug is required.");
  }

  const postsCol = db.collection("posts");
  const existing = await postsCol.findOne({ slug });
  if (existing) {
    throw new Error("A blog post with this slug already exists.");
  }

  const contentText = String(payload.content || "").trim();
  const bodyParagraphs = contentText
    ? contentText.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
    : [];
  const now = new Date().toISOString();

  const newPost = {
    slug,
    title: String(payload.title || "").trim(),
    category: String(payload.category || "Architecture").trim(),
    date: String(payload.date || "December 2026").trim(),
    readTime: String(payload.readTime || "4 min read").trim(),
    excerpt: String(payload.excerpt || "").trim(),
    metaTitle: String(payload.metaTitle || payload.title || "").trim(),
    metaDescription: String(
      payload.metaDescription || payload.excerpt || ""
    ).trim(),
    image: String(payload.image || "").trim(),
    content: contentText,
    body: bodyParagraphs,
    createdAt: now,
    updatedAt: now,
  };

  await postsCol.insertOne({ ...newPost });
  return newPost;
}

export async function updatePostBySlug(currentSlug, payload) {
  const db = await requireMongoDb();
  const postsCol = db.collection("posts");
  const existing = await postsCol.findOne({ slug: currentSlug });
  if (!existing) return null;

  const nextSlug = payload.slug ? normalizeSlug(payload.slug) : existing.slug;
  if (nextSlug !== currentSlug) {
    const collision = await postsCol.findOne({ slug: nextSlug });
    if (collision) {
      throw new Error("Another blog post already uses that slug.");
    }
  }

  const contentText =
    payload.content !== undefined
      ? String(payload.content).trim()
      : existing.content || (existing.body || []).join("\n\n");
  const bodyParagraphs = contentText
    ? contentText.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
    : [];

  const updatedFields = {
    slug: nextSlug,
    title: payload.title !== undefined ? String(payload.title).trim() : existing.title,
    category:
      payload.category !== undefined
        ? String(payload.category).trim()
        : existing.category,
    date: payload.date !== undefined ? String(payload.date).trim() : existing.date,
    readTime:
      payload.readTime !== undefined
        ? String(payload.readTime).trim()
        : existing.readTime,
    excerpt:
      payload.excerpt !== undefined
        ? String(payload.excerpt).trim()
        : existing.excerpt,
    metaTitle:
      payload.metaTitle !== undefined
        ? String(payload.metaTitle).trim()
        : existing.metaTitle,
    metaDescription:
      payload.metaDescription !== undefined
        ? String(payload.metaDescription).trim()
        : existing.metaDescription,
    image: payload.image !== undefined ? String(payload.image).trim() : existing.image,
    content: contentText,
    body: bodyParagraphs,
    updatedAt: new Date().toISOString(),
  };

  await postsCol.updateOne({ slug: currentSlug }, { $set: updatedFields });
  return sanitizePostDoc({ ...existing, ...updatedFields });
}

export async function deletePostBySlug(slug) {
  const db = await requireMongoDb();
  const res = await db.collection("posts").deleteOne({ slug });
  return res.deletedCount > 0;
}

export async function createEnquiry(payload) {
  const db = await requireMongoDb();
  const enquiry = {
    fullName: String(payload.fullName || "").trim(),
    email: String(payload.email || "").trim(),
    phone: String(payload.phone || "").trim(),
    location: String(payload.location || "").trim(),
    propertyType: String(payload.propertyType || "").trim(),
    budget: String(payload.budget || "").trim(),
    requirements: String(payload.requirements || "").trim(),
    createdAt: new Date().toISOString(),
  };
  const result = await db.collection("enquiries").insertOne({ ...enquiry });
  return { id: String(result.insertedId), ...enquiry };
}

export async function getEnquiries() {
  const db = await requireMongoDb();
  const docs = await db
    .collection("enquiries")
    .find({})
    .sort({ createdAt: -1 })
    .limit(50)
    .toArray();
  return docs.map(({ _id, ...rest }) => ({
    id: String(_id),
    ...rest,
  }));
}
