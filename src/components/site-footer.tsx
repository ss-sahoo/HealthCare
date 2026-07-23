export function SiteFooter() {
  return (
    <footer className="border-t border-border py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-wrap gap-4 items-center justify-between text-sm text-muted-foreground">
        <span>© {new Date().getFullYear()} Meridian General Hospital</span>
        <span className="font-serif italic">Care, above all.</span>
      </div>
    </footer>
  );
}
