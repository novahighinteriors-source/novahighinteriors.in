import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import FinalCta from "@/components/FinalCta";
import { getPosts } from "@/lib/cmsStore";
import { DEFAULT_HERO_IMAGE } from "@/data/studioData";
import { EditorialReveal, ParallaxImage } from "@/components/MotionPrimitives";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Journal & Interior Architecture Insights",
  description:
    "Editorial essays on natural stone, architectural proportion, lighting choreography, and bespoke materiality across Noida residences by Nova High Interiors.",
  alternates: { canonical: "/journal" },
};

export default async function JournalPage() {
  const posts = await getPosts();

  return (
    <div className="bg-white text-[#25231F]">
      <PageHeader
        eyebrow="Editorial Journal"
        title="Notes on"
        italicWord="Architecture & Materiality"
        description="Essays, material studies, and Noida studio perspectives on quiet luxury, spatial proportion, and enduring craftsmanship."
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          {posts.length === 0 ? (
            <div className="border border-[#25231F]/12 bg-[#F7F6F3] p-12 text-center">
              <p className="font-serif text-3xl font-light text-[#25231F]">
                Journal Essays Coming Soon
              </p>
              <p className="mt-3 font-sans text-sm font-light text-[#000000]">
                Publish articles from the Studio CMS to display them here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-16 md:grid-cols-3">
              {posts.map((entry, idx) => (
                <EditorialReveal key={entry.slug} delay={idx * 0.08}>
                  <article className="group">
                    <Link href={`/journal/${entry.slug}`} data-cursor="view" className="block">
                      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F7F6F3]">
                        <ParallaxImage
                          src={entry.image || DEFAULT_HERO_IMAGE}
                          alt={entry.title}
                          className="h-full w-full"
                        />
                      </div>
                      <div className="mt-5 flex items-center gap-3 font-sans text-[10px] uppercase tracking-[0.22em] text-[#A18A6B]">
                        <span>{entry.category}</span>
                        <span className="h-1 w-1 rounded-full bg-[#000000]/50" />
                        <span className="text-[#000000]">{entry.date}</span>
                      </div>
                      <h2 className="mt-2 font-serif text-3xl font-light leading-snug text-[#25231F] transition-colors group-hover:text-[#A18A6B]">
                        {entry.title}
                      </h2>
                      <p className="mt-3 font-sans text-sm font-light leading-relaxed text-[#000000]">
                        {entry.excerpt}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F] group-hover:text-[#A18A6B]">
                        <span>Read Essay</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </span>
                    </Link>
                  </article>
                </EditorialReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
