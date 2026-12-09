import { EditorialReveal } from "@/components/MotionPrimitives";

export default function PageHeader({ eyebrow, title, italicWord, description }) {
  return (
    <section className="border-b border-[#25231F]/10 bg-[#F5F2EC] pt-36 pb-16 sm:pt-44 sm:pb-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <EditorialReveal>
          <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-[#A18A6B]">
            {eyebrow}
          </p>
        </EditorialReveal>

        <EditorialReveal delay={0.08}>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl sm:text-6xl lg:text-7xl font-light leading-[1.06] tracking-tight text-[#25231F]">
            {title}{" "}
            {italicWord && (
              <span className="italic font-normal text-[#A18A6B]">{italicWord}</span>
            )}
          </h1>
        </EditorialReveal>

        {description && (
          <EditorialReveal delay={0.16}>
            <p className="mt-6 max-w-2xl font-sans text-base sm:text-lg font-light leading-relaxed text-[#77736B]">
              {description}
            </p>
          </EditorialReveal>
        )}
      </div>
    </section>
  );
}
