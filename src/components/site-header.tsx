import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export function SiteHeader() {
  const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/specialties", label: "Specialties" },
    { to: "/doctors", label: "Doctors" },
    { to: "/contact", label: "Contact" },
  ] as const;

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-background/70 border-b border-border">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary grid place-items-center text-primary-foreground font-serif text-lg">
            M
          </div>
          <span className="font-serif text-xl">Meridian</span>
        </Link>
        <nav className="hidden md:flex gap-8 text-sm text-muted-foreground">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-foreground" }}
              className="hover:text-foreground transition"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm hover:bg-primary/90"
        >
          Book appointment <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </header>
  );
}
