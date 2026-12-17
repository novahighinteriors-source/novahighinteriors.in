import fs from "fs";
import os from "os";
import path from "path";
import { JOURNAL_ENTRIES } from "@/data/studioData";
import { getMongoDb, hasMongoUri } from "@/lib/mongodb";

const LOCAL_DATA_DIR = path.join(process.cwd(), "data");
const LOCAL_CMS_FILE = path.join(LOCAL_DATA_DIR, "cms-data.json");
const TMP_DATA_DIR = path.join(os.tmpdir(), "novahighinteriors-cms");
const TMP_CMS_FILE = path.join(TMP_DATA_DIR, "cms-data.json");

const DEFAULT_BANNER = {
  eyebrow: "Nova High Interiors · Noida & Delhi NCR Design Studio",
  headlineLine1: "Spaces Designed",
  headlineItalic: "To Be Remembered.",
  supportingText:
    "We create timeless interiors where architecture, craftsmanship and everyday living come together.",
  ctaPrimaryText: "Explore Our Projects",
  ctaSecondaryText: "Start a Conversation",
  image: "/images/hero-living.jpg",
  updatedAt: "2026-12-09T00:00:00.000Z",
};

const DEFAULT_POSTS = JOURNAL_ENTRIES.map((entry) => ({
  ...entry,
  metaTitle: `${entry.title} | Nova High Interiors Noida`,
  metaDescription: entry.excerpt,
  content: entry.body.join("\n\n"),
  createdAt: "2026-12-09T00:00:00.000Z",
  updatedAt: "2026-12-09T00:00:00.000Z",
}));

function getDefaultData() {
  return {
    banner: { ...DEFAULT_BANNER },
    posts: DEFAULT_POSTS.map((p) => ({ ...p })),
  };
}

function safeReadJson(filePath) {
  try {
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, "utf-8");
    const parsed = JSON.parse(raw);
    return {
      banner: { ...DEFAULT_BANNER, ...(parsed.banner || {}) },
      posts: Array.isArray(parsed.posts) ? parsed.posts : DEFAULT_POSTS,
    };
  } catch {
    return null;
  }
}

function readLocalFallback() {
  if (globalThis.__NHI_CMS_CACHE__) {
    return globalThis.__NHI_CMS_CACHE__;
  }
  const fromTmp = safeReadJson(TMP_CMS_FILE);
  if (fromTmp) {
    globalThis.__NHI_CMS_CACHE__ = fromTmp;
    return fromTmp;
  }
  const fromLocal = safeReadJson(LOCAL_CMS_FILE);
  if (fromLocal) {
    globalThis.__NHI_CMS_CACHE__ = fromLocal;
    return fromLocal;
  }
  return getDefaultData();
}

function writeLocalFallback(data) {
  globalThis.__NHI_CMS_CACHE__ = data;
  const serialized = JSON.stringify(data, null, 2);

  try {
    if (!fs.existsSync(LOCAL_DATA_DIR)) {
      fs.mkdirSync(LOCAL_DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(LOCAL_CMS_FILE, serialized, "utf-8");
    return;
  } catch {
    // Read-only filesystem fallback
  }

  try {
    if (!fs.existsSync(TMP_DATA_DIR)) {
      fs.mkdirSync(TMP_DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(TMP_CMS_FILE, serialized, "utf-8");
  } catch {
    // Keep memory cache
  }
}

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
  return rest;
}

async function tryGetMongoDb() {
  if (!hasMongoUri()) return null;
  try {
    return await getMongoDb();
  } catch (err) {
    console.error("MongoDB unavailable, using fallback store:", err.message);
    return null;
  }
}

async function seedMongoPostsIfEmpty(db) {
  const postsCol = db.collection("posts");
  const count = await postsCol.countDocuments();
  if (count === 0) {
    await postsCol.insertMany(DEFAULT_POSTS.map((p) => ({ ...p })));
  }
}

export async function getBanner() {
  const db = await tryGetMongoDb();
  if (db) {
    try {
      const settingsCol = db.collection("site_settings");
      const doc = await settingsCol.findOne({ _id: "hero_banner" });
      if (!doc) {
        const seeded = { _id: "hero_banner", ...DEFAULT_BANNER };
        await settingsCol.insertOne(seeded);
        return { ...DEFAULT_BANNER };
      }
      const { _id, ...banner } = doc;
      return { ...DEFAULT_BANNER, ...banner };
    } catch (err) {
      console.error("MongoDB getBanner fallback:", err.message);
    }
  }
  return readLocalFallback().banner;
}

export async function updateBanner(updates) {
  const nextFields = {
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  const db = await tryGetMongoDb();
  if (db) {
    try {
      const settingsCol = db.collection("site_settings");
      const existing = await getBanner();
      const merged = { ...existing, ...nextFields };
      await settingsCol.updateOne(
        { _id: "hero_banner" },
        { $set: merged },
        { upsert: true }
      );
      return merged;
    } catch (err) {
      console.error("MongoDB updateBanner fallback:", err.message);
    }
  }

  const data = readLocalFallback();
  const nextBanner = { ...data.banner, ...nextFields };
  writeLocalFallback({ ...data, banner: nextBanner });
  return nextBanner;
}

export async function getPosts() {
  const db = await tryGetMongoDb();
  if (db) {
    try {
      await seedMongoPostsIfEmpty(db);
      const docs = await db
        .collection("posts")
        .find({})
        .sort({ createdAt: -1, updatedAt: -1 })
        .toArray();
      return docs.map(sanitizePostDoc);
    } catch (err) {
      console.error("MongoDB getPosts fallback:", err.message);
    }
  }
  return readLocalFallback().posts;
}

export async function getPostBySlug(slug) {
  const db = await tryGetMongoDb();
  if (db) {
    try {
      await seedMongoPostsIfEmpty(db);
      const doc = await db.collection("posts").findOne({ slug });
      return sanitizePostDoc(doc);
    } catch (err) {
      console.error("MongoDB getPostBySlug fallback:", err.message);
    }
  }
  return readLocalFallback().posts.find((p) => p.slug === slug) || null;
}

export async function createPost(payload) {
  const slug = normalizeSlug(payload.slug || payload.title);
  if (!slug) {
    throw new Error("A valid post title or slug is required.");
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
    image: String(payload.image || "/images/hero-living.jpg").trim(),
    content: contentText,
    body: bodyParagraphs,
    createdAt: now,
    updatedAt: now,
  };

  const db = await tryGetMongoDb();
  if (db) {
    let mongoSaved = false;
    try {
      await seedMongoPostsIfEmpty(db);
      const postsCol = db.collection("posts");
      const existing = await postsCol.findOne({ slug });
      if (existing) {
        throw new Error("A blog post with this slug already exists.");
      }
      await postsCol.insertOne({ ...newPost });
      mongoSaved = true;
    } catch (err) {
      if (err.message === "A blog post with this slug already exists.") {
        throw err;
      }
      console.error("MongoDB createPost fallback:", err.message);
    }
    if (mongoSaved) return newPost;
  }

  const data = readLocalFallback();
  if (data.posts.some((p) => p.slug === slug)) {
    throw new Error("A blog post with this slug already exists.");
  }
  writeLocalFallback({ ...data, posts: [newPost, ...data.posts] });
  return newPost;
}

export async function updatePostBySlug(currentSlug, payload) {
  const db = await tryGetMongoDb();
  if (db) {
    try {
      await seedMongoPostsIfEmpty(db);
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
    } catch (err) {
      if (err.message === "Another blog post already uses that slug.") {
        throw err;
      }
      console.error("MongoDB updatePostBySlug fallback:", err.message);
    }
  }

  const data = readLocalFallback();
  const idx = data.posts.findIndex((p) => p.slug === currentSlug);
  if (idx === -1) return null;

  const existing = data.posts[idx];
  const nextSlug = payload.slug ? normalizeSlug(payload.slug) : existing.slug;
  if (
    nextSlug !== currentSlug &&
    data.posts.some((p) => p.slug === nextSlug)
  ) {
    throw new Error("Another blog post already uses that slug.");
  }

  const contentText =
    payload.content !== undefined
      ? String(payload.content).trim()
      : existing.content || (existing.body || []).join("\n\n");
  const bodyParagraphs = contentText
    ? contentText.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
    : [];

  const updated = {
    ...existing,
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

  const nextPosts = [...data.posts];
  nextPosts[idx] = updated;
  writeLocalFallback({ ...data, posts: nextPosts });
  return updated;
}

export async function deletePostBySlug(slug) {
  const db = await tryGetMongoDb();
  if (db) {
    try {
      const res = await db.collection("posts").deleteOne({ slug });
      return res.deletedCount > 0;
    } catch (err) {
      console.error("MongoDB deletePostBySlug fallback:", err.message);
    }
  }

  const data = readLocalFallback();
  const nextPosts = data.posts.filter((p) => p.slug !== slug);
  if (nextPosts.length === data.posts.length) return false;
  writeLocalFallback({ ...data, posts: nextPosts });
  return true;
}

export async function createEnquiry(payload) {
  const enquiry = {
    id: `${Date.now()}`,
    fullName: String(payload.fullName || "").trim(),
    email: String(payload.email || "").trim(),
    phone: String(payload.phone || "").trim(),
    location: String(payload.location || "").trim(),
    propertyType: String(payload.propertyType || "").trim(),
    budget: String(payload.budget || "").trim(),
    requirements: String(payload.requirements || "").trim(),
    createdAt: new Date().toISOString(),
  };

  const db = await tryGetMongoDb();
  if (db) {
    try {
      await db.collection("enquiries").insertOne({ ...enquiry });
      return enquiry;
    } catch (err) {
      console.error("MongoDB createEnquiry fallback:", err.message);
    }
  }

  const list = globalThis.__NHI_ENQUIRIES_CACHE__ || [];
  globalThis.__NHI_ENQUIRIES_CACHE__ = [enquiry, ...list];
  return enquiry;
}

export async function getEnquiries() {
  const db = await tryGetMongoDb();
  if (db) {
    try {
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
    } catch (err) {
      console.error("MongoDB getEnquiries fallback:", err.message);
    }
  }
  return globalThis.__NHI_ENQUIRIES_CACHE__ || [];
}
