export function SkeletonBox({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`nh-skeleton ${className}`}
    />
  );
}

export function HomeLoadingSkeleton() {
  return (
    <div className="bg-white">
      {/* Hero Skeleton */}
      <div className="relative flex min-h-[90vh] items-end bg-[#24231F]/90 pb-20 pt-36">
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14 space-y-6">
          <div className="h-3 w-56 bg-white/15" />
          <div className="h-16 sm:h-20 w-full max-w-2xl bg-white/15" />
          <div className="h-16 sm:h-20 w-full max-w-xl bg-white/12" />
          <div className="h-5 w-full max-w-md bg-white/10" />
          <div className="flex gap-4 pt-4">
            <div className="h-12 w-48 bg-white/20" />
            <div className="h-12 w-48 bg-white/10" />
          </div>
        </div>
      </div>

      {/* Two-Column Intro Skeleton */}
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SkeletonBox className="aspect-[4/5] w-full" />
          </div>
          <div className="lg:col-span-6 space-y-5 lg:pl-8">
            <SkeletonBox className="h-3 w-28" />
            <SkeletonBox className="h-12 w-4/5" />
            <SkeletonBox className="h-12 w-3/5" />
            <SkeletonBox className="h-24 w-full max-w-lg" />
            <SkeletonBox className="h-10 w-44" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function GalleryLoadingSkeleton() {
  return (
    <div className="bg-white">
      <div className="bg-[#24231F] pt-36 pb-16 sm:pt-44 sm:pb-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 space-y-5">
          <div className="h-3 w-36 bg-white/15" />
          <div className="h-14 w-80 bg-white/20" />
          <div className="h-5 w-full max-w-xl bg-white/12" />
        </div>
      </div>
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-16 space-y-10">
        <div className="flex flex-wrap gap-2.5 border-b border-[#25231F]/10 pb-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonBox key={i} className="h-10 w-36" />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonBox key={i} className="aspect-[4/3] w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function JournalLoadingSkeleton() {
  return (
    <div className="bg-white">
      <div className="border-b border-[#25231F]/10 pt-36 pb-16 sm:pt-44 sm:pb-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 space-y-5">
          <SkeletonBox className="h-3 w-32" />
          <SkeletonBox className="h-14 w-2/3 max-w-2xl" />
          <SkeletonBox className="h-5 w-full max-w-xl" />
        </div>
      </div>
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-20">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-4">
              <SkeletonBox className="aspect-[3/4] w-full" />
              <SkeletonBox className="h-3 w-40" />
              <SkeletonBox className="h-8 w-5/6" />
              <SkeletonBox className="h-14 w-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function JournalDetailLoadingSkeleton() {
  return (
    <div className="bg-white pt-36 pb-24">
      <div className="mx-auto max-w-4xl px-6 sm:px-10 space-y-8">
        <SkeletonBox className="h-3 w-44" />
        <SkeletonBox className="h-14 w-full" />
        <SkeletonBox className="h-14 w-3/4" />
        <SkeletonBox className="aspect-[16/10] w-full" />
        <div className="space-y-4 pt-4">
          <SkeletonBox className="h-4 w-full" />
          <SkeletonBox className="h-4 w-full" />
          <SkeletonBox className="h-4 w-11/12" />
          <SkeletonBox className="h-4 w-4/5" />
        </div>
      </div>
    </div>
  );
}

export function AdminLoadingSkeleton() {
  return (
    <div className="min-h-screen bg-white lg:pl-72">
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-72 bg-[#24231F] p-7">
        <div className="space-y-4 border-b border-white/10 pb-6">
          <div className="h-10 w-24 bg-white/15" />
          <div className="h-3 w-32 bg-white/10" />
        </div>
        <div className="mt-8 space-y-3">
          <div className="h-11 w-full bg-white/15" />
          <div className="h-11 w-full bg-white/10" />
          <div className="h-11 w-full bg-white/10" />
        </div>
      </aside>
      <div className="mx-auto max-w-5xl px-6 py-10 sm:px-10 lg:px-12 space-y-8">
        <div className="border-b border-[#25231F]/12 pb-6 space-y-3">
          <SkeletonBox className="h-3 w-36" />
          <SkeletonBox className="h-10 w-72" />
        </div>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <SkeletonBox className="h-12 w-full" />
            <SkeletonBox className="h-12 w-full" />
            <SkeletonBox className="h-24 w-full" />
          </div>
          <div className="lg:col-span-5">
            <SkeletonBox className="aspect-[4/3] w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
