import Link from "next/link";

export function AnnouncementBar() {
  return (
    <>
      {/* Announcement bar */}
        <div className="bg-ink text-white text-sm">
          <div className="mx-auto max-w-7xl px-5 py-2.5 flex items-center justify-center gap-2 text-center">
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-accent-400 animate-pulse"></span>
            <span className="text-white/80">New: send to <strong className="text-white font-semibold">20+ countries</strong> with a flat <strong className="text-white font-semibold">0.5%</strong> fee.</span>
            <Link href="/features" className="hidden sm:inline text-accent-400 font-semibold hover:text-accent-500 transition">Learn more -&gt;</Link>
          </div>
        </div>

        {/* Floating pill navbar */}
    </>
  );
}
