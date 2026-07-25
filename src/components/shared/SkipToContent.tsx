"use client";

export function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="fixed left-4 top-4 z-[200] -translate-y-full rounded-lg bg-saffron px-4 py-2 text-sm font-bold text-ink opacity-0 transition-all focus:translate-y-0 focus:opacity-100"
    >
      Skip to content
    </a>
  );
}
