import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NAV_LINKS, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled || open
          ? "bg-background/85 backdrop-blur-xl border-b border-border shadow-[0_4px_24px_-12px_rgba(10,123,131,0.18)]"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8 h-16 md:h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group" onClick={() => setOpen(false)}>
          <span className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary to-primary-glow grid place-items-center text-primary-foreground font-serif text-lg shadow-[var(--shadow-soft)] group-hover:scale-105 transition-transform">
            अ
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg md:text-xl text-foreground">{SITE.name}</span>
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.18em] text-muted-foreground font-mono">
              Physiotherapy · Delhi
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="px-3.5 py-2 text-sm font-medium text-foreground/75 hover:text-primary rounded-md transition-colors data-[status=active]:text-primary"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link to="/book-appointment">
            <Button variant="coral" size="pill">Book Now</Button>
          </Link>
        </div>

        <button
          className="lg:hidden h-10 w-10 grid place-items-center rounded-md text-foreground"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden absolute inset-x-0 top-full bg-background border-b border-border animate-fade-up">
          <nav className="mx-auto max-w-7xl px-5 py-6 flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="px-3 py-3 text-base font-medium text-foreground/85 hover:text-primary border-b border-border/60"
              >
                {l.label}
              </Link>
            ))}
            <Link to="/book-appointment" onClick={() => setOpen(false)} className="mt-4">
              <Button variant="coral" size="pill" className="w-full">Book Appointment</Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
