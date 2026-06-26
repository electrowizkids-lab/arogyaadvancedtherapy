import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { CONDITIONS_DETAIL } from "@/lib/conditions-data";

export const Route = createFileRoute("/conditions/")({
  head: () => ({
    meta: [
      { title: "Conditions We Treat — Aarogya Clinic Physiotherapy Delhi" },
      { name: "description", content: "Back pain, sciatica, knee pain, frozen shoulder, sports injuries, post-surgical rehab and more — expert physiotherapy in Delhi & online Pan-India." },
      { property: "og:title", content: "Conditions We Treat — Aarogya Clinic" },
      { property: "og:description", content: "Evidence-based physiotherapy for 9+ common and complex conditions." },
    ],
    links: [{ rel: "canonical", href: "/conditions" }],
  }),
  component: Conditions,
});

function Conditions() {
  return (
    <>
      <PageHero
        eyebrow="Conditions We Treat"
        title={<>From everyday pain to <span className="gradient-text">complex rehab</span>.</>}
        subtitle="Whatever the diagnosis, our protocols are evidence-based, personalised, and designed to get you back to the life you love."
      />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CONDITIONS_DETAIL.map((c) => (
            <Link
              key={c.slug}
              to="/conditions/$slug"
              params={{ slug: c.slug }}
              className="p-7 rounded-3xl bg-card border border-border hover-lift group block"
            >
              <span className="text-3xl">{c.icon}</span>
              <h2 className="mt-4 font-serif text-xl text-foreground group-hover:text-primary transition-colors">{c.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.shortDesc}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary">
                Learn more <ArrowRight className="size-4" />
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Link to="/book-appointment">
            <Button variant="coral" size="xl" className="rounded-full">Talk to a physiotherapist</Button>
          </Link>
        </div>
      </section>
    </>
  );
}
