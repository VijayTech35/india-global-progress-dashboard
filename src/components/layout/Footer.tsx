export function Footer() {
  return (
    <footer className="mt-auto border-t border-horizon/40 bg-panel">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md meridian-gradient" />
            <span className="font-heading text-sm font-semibold text-paper">
              Bharat Meridian
            </span>
          </div>

          <p className="text-xs text-paper-muted">
            India&apos;s Global Progress Dashboard &mdash; Data sourced from UN, World Bank, IMF, WHO &amp; more.
          </p>

          <p className="text-[10px] text-paper-muted/60">
            &copy; {new Date().getFullYear()} Bharat Meridian
          </p>
        </div>
      </div>
    </footer>
  );
}
