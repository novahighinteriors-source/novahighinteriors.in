"use client";

import Link from "next/link";

export default function GlobalSegmentError({ reset }) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-white px-6 text-center text-[#25231F]">
      <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-[#A18A6B]">
        Nova High Interiors
      </p>
      <h1 className="mt-4 font-serif text-4xl font-light sm:text-5xl">
        Unable to load this view
      </h1>
      <p className="mt-4 max-w-md font-sans text-sm font-light leading-relaxed text-[#000000]">
        A temporary connection issue interrupted loading. Please refresh the
        page or return to our studio homepage.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => reset()}
          className="bg-[#24231F] px-7 py-3.5 font-sans text-xs uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#A18A6B]"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="border border-[#25231F]/25 px-7 py-3.5 font-sans text-xs uppercase tracking-[0.2em] text-[#25231F] transition-colors hover:border-[#25231F]"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
