import { Link } from "@tanstack/react-router";
import { type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  cta,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  cta?: { to: string; label: string };
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-ivory to-background">
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none [background-image:radial-gradient(circle_at_1px_1px,var(--color-primary)_1px,transparent_0)] [background-size:28px_28px]" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8 py-20 md:py-28 text-center">
        {eyebrow && (
          <p className="inline-block px-3 py-1 rounded-full border border-primary/25 bg-primary/5 text-primary text-xs font-mono uppercase tracking-widest mb-5">
            {eyebrow}
          </p>
        )}
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-foreground leading-[1.05] animate-fade-up">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
        {cta && (
          <div className="mt-8">
            <Link to={cta.to}>
              <Button variant="coral" size="xl" className="rounded-full">
                {cta.label} <ArrowRight className="size-4" />
              </Button>
            </Link>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
