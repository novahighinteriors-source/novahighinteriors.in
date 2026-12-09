import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EditorialReveal } from "@/components/MotionPrimitives";

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-[#24231F] py-28 sm:py-36 text-[#F5F2EC]">
      {/* Subtle architectural hairline accents */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-white/10" />
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-3xl text-center">
          <EditorialReveal>
            <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-[#A18A6B]">
              Begin Your Commission
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.1}>
            <h2 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.08] tracking-tight text-white">
              Let&apos;s Create Something{" "}
              <span className="italic font-normal text-[#EAE5DC]">Extraordinary.</span>
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl font-sans text-base font-light leading-relaxed text-[#EAE5DC]/75">
              Have a space in mind? Let&apos;s discuss how thoughtful design can
              transform the way you live and experience your surroundings.
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.3}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 border border-[#A18A6B] bg-[#A18A6B] px-8 py-4 font-sans text-xs uppercase tracking-[0.22em] text-[#24231F] transition-all duration-300 hover:bg-transparent hover:text-[#F5F2EC]"
              >
                <span>Start Your Project</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 border border-white/25 px-8 py-4 font-sans text-xs uppercase tracking-[0.22em] text-[#F5F2EC] transition-colors duration-300 hover:border-white"
              >
                <span>Explore Portfolio</span>
              </Link>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
