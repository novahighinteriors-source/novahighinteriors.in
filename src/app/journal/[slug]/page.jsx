import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { JOURNAL_ENTRIES } from "@/data/studioData";
import FinalCta from "@/components/FinalCta";

export async function generateStaticParams() {
  return JOURNAL_ENTRIES.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const entry = JOURNAL_ENTRIES.find((item) => item.slug === slug);
  if (!entry) return { title: "Essay Not Found" };
  return {
    title: entry.title,
    description: entry.excerpt,
  };
}

export default async function JournalArticlePage({ params }) {
  const { slug } = await params;
  const entry = JOURNAL_ENTRIES.find((item) => item.slug === slug);
  if (!entry) notFound();

  return (
    <article className="bg-[#F5F2EC] text-[#25231F]">
      <header className="pt-36 pb-12 sm:pt-44 sm:pb-16">
        <div className="mx-auto max-w-4xl px-6 sm:px-10">
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.22em] text-[#77736B] transition-colors hover:text-[#25231F]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>All Journal Essays</span>
          </Link>

          <div className="mt-8 flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.24em] text-[#A18A6B]">
            <span>{entry.category}</span>
            <span className="h-1 w-1 rounded-full bg-[#77736B]/50" />
            <span className="text-[#77736B]">{entry.date}</span>
            <span className="h-1 w-1 rounded-full bg-[#77736B]/50" />
            <span className="text-[#77736B]">{entry.readTime}</span>
          </div>

          <h1 className="mt-5 font-serif text-4xl sm:text-6xl font-light leading-[1.08] text-[#25231F]">
            {entry.title}
          </h1>
          <p className="mt-6 font-serif text-xl sm:text-2xl font-light italic leading-relaxed text-[#77736B]">
            {entry.excerpt}
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 sm:px-10">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE5DC]">
          <Image
            src={entry.image}
            alt={entry.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 sm:px-10 py-16 sm:py-24 space-y-8">
        {entry.body.map((paragraph, idx) => (
          <p
            key={idx}
            className="font-sans text-base sm:text-lg font-light leading-[1.85] text-[#25231F]/85"
          >
            {paragraph}
          </p>
        ))}
      </section>

      <FinalCta />
    </article>
  );
}
