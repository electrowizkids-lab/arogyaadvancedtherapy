import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, HandHeart, Zap, Activity, Waves, Tag, Dumbbell } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { TREATMENTS_DETAIL } from "@/lib/treatments-data";

export const Route = createFileRoute("/treatments/")({
  head: () => ({
    meta: [
      { title: "Physiotherapy Treatments — Aarogya Clinic Delhi" },
      { name: "description", content: "Manual therapy, dry needling, electrotherapy, ultrasound, kinesio taping, exercise therapy & more — modern, evidence-based physiotherapy treatments." },
      { property: "og:title", content: "Physiotherapy Treatments — Aarogya Clinic" },
      { property: "og:description", content: "Modern evidence-based physiotherapy modalities used at Aarogya Clinic." },
    ],
    links: [{ rel: "canonical", href: "/treatments" }],
  }),
  component: Treatments,
});

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "manual-therapy": HandHeart,
  "dry-needling": Zap,
  "electrotherapy": Activity,
  "ultrasound-laser": Waves,
  "kinesio-taping": Tag,
  "exercise-therapy": Dumbbell,
};

function Treatments() {
  return (
    <>
      <PageHero
        eyebrow="Treatments"
        title={<>Modalities that <span className="gradient-text">actually move the needle</span>.</>}
        subtitle="Every treatment we offer is backed by evidence and chosen based on your assessment — not a one-size-fits-all menu."
      />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TREATMENTS_DETAIL.map((t) => {
            const Icon = ICONS[t.slug] ?? HandHeart;
            return (
              <Link
                key={t.slug}
                to="/treatments/$slug"
                params={{ slug: t.slug }}
                className="p-7 rounded-3xl bg-gradient-to-br from-background to-ivory border border-border hover-lift group block"
              >
                <div className="h-11 w-11 rounded-xl bg-primary/10 grid place-items-center text-primary mb-5">
                  <Icon className="size-5" />
                </div>
                <h2 className="font-serif text-xl text-foreground group-hover:text-primary transition-colors">{t.name}</h2>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{t.shortDesc}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  Learn more <ArrowRight className="size-4" />
                </span>
              </Link>
            );
          })}
        </div>
        <div className="mt-16 text-center">
          <Link to="/book-appointment">
            <Button variant="coral" size="xl" className="rounded-full">Find the right treatment for you</Button>
          </Link>
        </div>
      </section>
    </>
  );
}
