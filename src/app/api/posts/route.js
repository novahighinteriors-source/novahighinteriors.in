import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAuthenticated } from "@/lib/auth";
import { createPost, getPosts } from "@/lib/cmsStore";

export async function GET() {
  const posts = await getPosts();
  return NextResponse.json({ posts });
}

export async function POST(request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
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

    const post = await createPost(body);
    revalidatePath("/journal");
    revalidatePath(`/journal/${post.slug}`);
    revalidatePath("/sitemap.xml");
    return NextResponse.json({ post }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to create blog post." },
      { status: 400 }
    );
  }
}
