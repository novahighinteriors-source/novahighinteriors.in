import fs from "fs";
import path from "path";
import { JOURNAL_ENTRIES } from "@/data/studioData";

const DATA_DIR = path.join(process.cwd(), "data");
const CMS_FILE = path.join(DATA_DIR, "cms-data.json");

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
}));

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(CMS_FILE)) {
    const initial = {
      banner: DEFAULT_BANNER,
      posts: DEFAULT_POSTS,
    };
    fs.writeFileSync(CMS_FILE, JSON.stringify(initial, null, 2), "utf-8");
  }
}

export function readCmsData() {
  ensureDataFile();
  const raw = fs.readFileSync(CMS_FILE, "utf-8");
  const parsed = JSON.parse(raw);
  return {
    banner: { ...DEFAULT_BANNER, ...(parsed.banner || {}) },
    posts: Array.isArray(parsed.posts) ? parsed.posts : DEFAULT_POSTS,
  };
}

export function writeCmsData(data) {
  ensureDataFile();
  fs.writeFileSync(CMS_FILE, JSON.stringify(data, null, 2), "utf-8");
}

export function getBanner() {
  return readCmsData().banner;
}

export function updateBanner(updates) {
  const data = readCmsData();
  const nextBanner = {
    ...data.banner,
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  writeCmsData({ ...data, banner: nextBanner });
  return nextBanner;
}

export function getPosts() {
  return readCmsData().posts;
}

export function getPostBySlug(slug) {
  return getPosts().find((p) => p.slug === slug) || null;
}

export function normalizeSlug(input) {
  return String(input || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function createPost(payload) {
  const data = readCmsData();
  const slug = normalizeSlug(payload.slug || payload.title);
  if (!slug) {
    throw new Error("A valid post title or slug is required.");
  }
  if (data.posts.some((p) => p.slug === slug)) {
    throw new Error("A blog post with this slug already exists.");
  }

  const contentText = String(payload.content || "").trim();
  const bodyParagraphs = contentText
    ? contentText.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
    : [];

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
    updatedAt: new Date().toISOString(),
  };

  const nextPosts = [newPost, ...data.posts];
  writeCmsData({ ...data, posts: nextPosts });
  return newPost;
}

export function updatePostBySlug(currentSlug, payload) {
  const data = readCmsData();
  const idx = data.posts.findIndex((p) => p.slug === currentSlug);
  if (idx === -1) {
    return null;
  }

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
  writeCmsData({ ...data, posts: nextPosts });
  return updated;
}

export function deletePostBySlug(slug) {
  const data = readCmsData();
  const nextPosts = data.posts.filter((p) => p.slug !== slug);
  if (nextPosts.length === data.posts.length) {
    return false;
  }
  writeCmsData({ ...data, posts: nextPosts });
  return true;
}
