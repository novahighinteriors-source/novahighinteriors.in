import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAuthenticated } from "@/lib/auth";
import {
  deletePostBySlug,
  getPostBySlug,
  updatePostBySlug,
} from "@/lib/cmsStore";

export async function GET(_request, { params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }
  return NextResponse.json({ post });
}

export async function PUT(request, { params }) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { slug } = await params;
    const body = await request.json();
    if (!body?.title?.trim()) {
      return NextResponse.json(
        { error: "Post title is required." },
        { status: 400 }
      );
    }
    if (!body?.metaTitle?.trim() || !body?.metaDescription?.trim()) {
      return NextResponse.json(
        { error: "SEO Meta Title and Meta Description are required." },
        { status: 400 }
      );
    }
    if (!body?.content?.trim()) {
      return NextResponse.json(
        { error: "Blog post content is required." },
        { status: 400 }
      );
    }

    const updated = await updatePostBySlug(slug, body);
    if (!updated) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    revalidatePath("/journal");
    revalidatePath(`/journal/${slug}`);
    revalidatePath(`/journal/${updated.slug}`);
    revalidatePath("/sitemap.xml");
    return NextResponse.json({ post: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to update post." },
      { status: 400 }
    );
  }
}

export async function DELETE(_request, { params }) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await params;
  const deleted = await deletePostBySlug(slug);
  if (!deleted) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  revalidatePath("/journal");
  revalidatePath(`/journal/${slug}`);
  revalidatePath("/sitemap.xml");
  return NextResponse.json({ deleted: true });
}
