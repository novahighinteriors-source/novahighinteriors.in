import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPostBySlug } from "@/lib/cmsStore";
import { SITE_URL, STUDIO_INFO } from "@/data/studioData";
import FinalCta from "@/components/FinalCta";
import JsonLd from "@/components/JsonLd";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const entry = await getPostBySlug(slug);
  if (!entry) return { title: "Essay Not Found" };

  const seoTitle = entry.metaTitle || entry.title;
  const seoDesc = entry.metaDescription || entry.excerpt;

  return {
    title: seoTitle,
    description: seoDesc,
    alternates: {
      canonical: `/journal/${entry.slug}`,
    },
    openGraph: {
      type: "article",
      title: seoTitle,
      description: seoDesc,
      url: `${SITE_URL}/journal/${entry.slug}`,
      images: [{ url: entry.image || "/images/hero-living.jpg", alt: entry.title }],
    },
  };
}

export default async function JournalArticlePage({ params }) {
  const { slug } = await params;
  const entry = await getPostBySlug(slug);
  if (!entry) notFound();

  const paragraphs =
    Array.isArray(entry.body) && entry.body.length > 0
      ? entry.body
      : String(entry.content || "")
          .split(/\n\s*\n/)
          .filter(Boolean);

  const imageSrc = entry.image || "/images/hero-living.jpg";
  const schemaImage = imageSrc.startsWith("http")
    ? imageSrc
    : imageSrc.startsWith("data:")
    ? `${SITE_URL}/images/hero-living.jpg`
    : `${SITE_URL}${imageSrc}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: entry.metaTitle || entry.title,
    description: entry.metaDescription || entry.excerpt,
    image: schemaImage,
    author: {
      "@type": "Organization",
      name: STUDIO_INFO.name,
    },
    publisher: {
      "@type": "Organization",
      name: STUDIO_INFO.name,
    },
    mainEntityOfPage: `${SITE_URL}/journal/${entry.slug}`,
  };

  return (
    <article className="bg-white text-[#25231F]">
      <JsonLd data={articleSchema} />

      <header className="pt-36 pb-12 sm:pt-44 sm:pb-16">
        <div className="mx-auto max-w-4xl px-6 sm:px-10">
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.22em] text-[#000000] transition-colors hover:text-[#25231F]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>All Journal Essays</span>
          </Link>

          <div className="mt-8 flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.24em] text-[#A18A6B]">
            <span>{entry.category}</span>
            <span className="h-1 w-1 rounded-full bg-[#000000]/50" />
            <span className="text-[#000000]">{entry.date}</span>
            <span className="h-1 w-1 rounded-full bg-[#000000]/50" />
            <span className="text-[#000000]">{entry.readTime}</span>
          </div>

          <h1 className="mt-5 font-serif text-4xl sm:text-6xl font-light leading-[1.08] text-[#25231F]">
            {entry.title}
          </h1>
          <p className="mt-6 font-serif text-xl sm:text-2xl font-light italic leading-relaxed text-[#000000]">
            {entry.excerpt}
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 sm:px-10">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F7F6F3]">
          <Image
            src={entry.image || "/images/hero-living.jpg"}
            alt={entry.title}
            fill
            priority
            unoptimized={Boolean(
              entry.image?.startsWith("http") ||
                entry.image?.startsWith("/uploads/") ||
                entry.image?.startsWith("data:")
            )}
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 sm:px-10 py-16 sm:py-24 space-y-8">
        {paragraphs.map((paragraph, idx) => (
          <p
            key={idx}
            className="font-sans text-base sm:text-lg font-light leading-[1.85] text-[#000000]"
          >
            {paragraph}
          </p>
        ))}
      </section>

      <FinalCta />
    </article>
  );
}
