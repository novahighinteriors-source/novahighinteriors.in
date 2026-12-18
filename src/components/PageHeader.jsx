import Image from "next/image";
import { EditorialReveal } from "@/components/MotionPrimitives";

export default function PageHeader({
  eyebrow,
  title,
  italicWord,
  description,
  backgroundImage,
  backgroundAlt,
}) {
  const hasBg = Boolean(backgroundImage);

  return (
    <section
      className={`relative overflow-hidden border-b border-[#25231F]/10 pt-36 pb-16 sm:pt-44 sm:pb-24 ${
        hasBg ? "bg-[#24231F] text-white" : "bg-white text-[#25231F]"
      }`}
    >
      {hasBg && (
        <div className="absolute inset-0">
          <Image
            src={backgroundImage}
            alt={backgroundAlt || `${title} ${italicWord || ""}`.trim()}
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#24231F]/88 via-[#24231F]/68 to-[#24231F]/45" />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <EditorialReveal>
          <p
            className={`font-sans text-[11px] uppercase tracking-[0.3em] ${
              hasBg ? "text-[#EAE5DC]/90" : "text-[#A18A6B]"
            }`}
          >
            {eyebrow}
          </p>
        </EditorialReveal>

        <EditorialReveal delay={0.08}>
          <h1
            className={`mt-5 max-w-4xl font-serif text-4xl sm:text-6xl lg:text-7xl font-light leading-[1.06] tracking-tight ${
              hasBg ? "text-white" : "text-[#25231F]"
            }`}
          >
            {title}{" "}
            {italicWord && (
              <span
                className={`italic font-normal ${
                  hasBg ? "text-[#EAE5DC]" : "text-[#A18A6B]"
                }`}
              >
                {italicWord}
              </span>
            )}
          </h1>
        </EditorialReveal>

        {description && (
          <EditorialReveal delay={0.16}>
            <p
              className={`mt-6 max-w-2xl font-sans text-base sm:text-lg font-light leading-relaxed ${
                hasBg ? "text-[#EAE5DC]/90" : "text-[#000000]"
              }`}
            >
              {description}
            </p>
          </EditorialReveal>
        )}
      </div>
    </section>
  );
}
