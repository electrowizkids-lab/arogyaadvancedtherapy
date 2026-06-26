import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Clock, Stethoscope, HeartPulse, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { getConditionBySlug, CONDITIONS_DETAIL, type ConditionDetail } from "@/lib/conditions-data";
import { getTreatmentBySlug } from "@/lib/treatments-data";

export const Route = createFileRoute("/conditions/$slug")({
  loader: ({ params }) => {
    const condition = getConditionBySlug(params.slug);
    if (!condition) throw notFound();
    return { condition };
  },
  head: ({ loaderData, params }) => {
    const c = loaderData?.condition;
    const title = c ? `${c.name} — Physiotherapy Treatment in Delhi | Aarogya Clinic` : "Condition — Aarogya Clinic";
    const desc = c ? `${c.shortDesc} Evidence-based physiotherapy for ${c.name.toLowerCase()} at Aarogya Clinic, Delhi. In-clinic, home visit & online consultation Pan-India.` : "";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/conditions/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/conditions/${params.slug}` }],
      scripts: c
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "MedicalCondition",
                name: c.name,
                description: c.overview,
                possibleTreatment: c.relatedTreatments.map((s) => ({ "@type": "MedicalTherapy", name: s })),
              }),
            },
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: c.faqs.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a },
                })),
              }),
            },
          ]
        : [],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-5 py-32 text-center">
      <h1 className="font-serif text-3xl">Condition not found</h1>
      <Link to="/conditions" className="mt-6 inline-block text-primary underline">Back to all conditions</Link>
    </div>
  ),
  component: ConditionPage,
});

function ConditionPage() {
  const { condition: c } = Route.useLoaderData() as { condition: ConditionDetail };

  return (
    <article>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-ivory to-background">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none [background-image:radial-gradient(circle_at_1px_1px,var(--color-primary)_1px,transparent_0)] [background-size:28px_28px]" />
        <div className="relative mx-auto max-w-5xl px-5 md:px-8 py-16 md:py-24">
          <div className="text-xs font-mono uppercase tracking-widest text-primary/80 mb-4">
            <Link to="/conditions" className="hover:underline">Conditions</Link> <span className="mx-2">›</span> {c.name}
          </div>
          <div className="flex items-start gap-5">
            <span className="text-5xl md:text-6xl">{c.icon}</span>
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground leading-tight">{c.name}</h1>
              <p className="mt-3 text-lg text-muted-foreground max-w-2xl">{c.heroTagline}</p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/book-appointment"><Button variant="coral" size="lg" className="rounded-full">Book consultation <ArrowRight className="size-4" /></Button></Link>
            <Link to="/online-consultation"><Button variant="soft" size="lg" className="rounded-full">Online consult</Button></Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-5 md:px-8 py-16 md:py-20 space-y-20">
        {/* Overview */}
        <section>
          <SectionHeading icon={Stethoscope} eyebrow="Overview" title="Understanding the condition" />
          <p className="mt-6 text-base md:text-lg text-foreground/85 leading-relaxed">{c.overview}</p>
        </section>

        {/* Symptoms + Causes */}
        <section className="grid md:grid-cols-2 gap-8">
          <Panel title="Symptoms we treat" items={c.symptoms} accent="coral" />
          <Panel title="Common causes" items={c.causes} accent="primary" />
        </section>

        {/* Diagnosis */}
        <section>
          <SectionHeading icon={Activity} eyebrow="Assessment" title="How we diagnose" />
          <ul className="mt-6 grid sm:grid-cols-2 gap-3">
            {c.diagnosis.map((d) => (
              <li key={d} className="flex gap-3 p-4 rounded-2xl bg-card border border-border">
                <CheckCircle2 className="size-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm text-foreground/85">{d}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Treatment Approach */}
        <section>
          <SectionHeading icon={HeartPulse} eyebrow="Protocol" title="Our treatment approach" />
          <div className="mt-6 grid md:grid-cols-3 gap-5">
            {c.treatmentApproach.map((t, i) => (
              <div key={t.title} className="p-6 rounded-3xl bg-gradient-to-br from-background to-ivory border border-border">
                <div className="text-xs font-mono uppercase tracking-widest text-coral">Step 0{i + 1}</div>
                <h3 className="mt-2 font-serif text-lg text-foreground">{t.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section>
          <SectionHeading icon={Clock} eyebrow="Recovery" title="What to expect, week by week" />
          <div className="mt-6 space-y-3">
            {c.recoveryTimeline.map((r) => (
              <div key={r.phase} className="grid md:grid-cols-[180px_180px_1fr] gap-3 md:gap-6 p-5 rounded-2xl bg-card border border-border">
                <div className="font-serif text-lg text-primary">{r.phase}</div>
                <div className="text-sm font-mono uppercase tracking-widest text-coral self-center">{r.duration}</div>
                <div className="text-sm text-foreground/85 leading-relaxed">{r.goals}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Self care */}
        <section className="p-8 md:p-10 rounded-3xl bg-primary/5 border border-primary/15">
          <h2 className="font-serif text-2xl text-foreground">Self-care tips you can start today</h2>
          <ul className="mt-5 grid sm:grid-cols-2 gap-x-8 gap-y-3">
            {c.selfCare.map((s) => (
              <li key={s} className="flex gap-3 text-sm text-foreground/85">
                <CheckCircle2 className="size-5 text-primary shrink-0 mt-0.5" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Related treatments */}
        <section>
          <SectionHeading eyebrow="Modalities" title="Treatments we may use" />
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {c.relatedTreatments.map((slug) => {
              const t = getTreatmentBySlug(slug);
              if (!t) return null;
              return (
                <Link key={slug} to="/treatments/$slug" params={{ slug }} className="p-5 rounded-2xl bg-card border border-border hover-lift group">
                  <div className="font-serif text-base text-foreground group-hover:text-primary transition-colors">{t.name}</div>
                  <div className="mt-2 text-xs text-muted-foreground line-clamp-2">{t.shortDesc}</div>
                  <div className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary">Learn more <ArrowRight className="size-3" /></div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* FAQ */}
        <section>
          <SectionHeading eyebrow="FAQ" title="Common questions" />
          <Accordion type="single" collapsible className="mt-4">
            {c.faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left font-serif text-base">{f.q}</AccordionTrigger>
                <AccordionContent className="text-foreground/80 leading-relaxed">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary/80 p-10 md:p-14 text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-primary-foreground">Ready to start your recovery?</h2>
          <p className="mt-3 text-primary-foreground/80 max-w-xl mx-auto">Book a consultation today — in-clinic in Delhi, at your home, or online from anywhere in India.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/book-appointment"><Button variant="coral" size="xl" className="rounded-full">Book appointment</Button></Link>
            <Link to="/contact"><Button size="xl" variant="soft" className="rounded-full">Talk to us</Button></Link>
          </div>
        </section>

        {/* Related conditions */}
        <section className="border-t border-border pt-12">
          <div className="text-xs font-mono uppercase tracking-widest text-primary/80">Explore more</div>
          <h3 className="mt-2 font-serif text-2xl">Other conditions we treat</h3>
          <div className="mt-6 flex flex-wrap gap-2">
            {CONDITIONS_DETAIL.filter((x) => x.slug !== c.slug).slice(0, 8).map((x) => (
              <Link key={x.slug} to="/conditions/$slug" params={{ slug: x.slug }} className="px-4 py-2 rounded-full bg-card border border-border text-sm hover:border-primary hover:text-primary transition-colors">
                {x.icon} {x.name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}

function SectionHeading({ icon: Icon, eyebrow, title }: { icon?: React.ComponentType<{ className?: string }>; eyebrow: string; title: string }) {
  return (
    <div className="flex items-center gap-3">
      {Icon && (
        <div className="h-10 w-10 rounded-xl bg-primary/10 grid place-items-center text-primary">
          <Icon className="size-5" />
        </div>
      )}
      <div>
        <div className="text-xs font-mono uppercase tracking-widest text-primary/80">{eyebrow}</div>
        <h2 className="font-serif text-2xl md:text-3xl text-foreground">{title}</h2>
      </div>
    </div>
  );
}

function Panel({ title, items, accent }: { title: string; items: string[]; accent: "coral" | "primary" }) {
  const dot = accent === "coral" ? "bg-coral" : "bg-primary";
  return (
    <div className="p-7 rounded-3xl bg-card border border-border">
      <h3 className="font-serif text-xl text-foreground">{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((i) => (
          <li key={i} className="flex gap-3 text-sm text-foreground/85">
            <span className={`size-1.5 rounded-full mt-2 shrink-0 ${dot}`} />
            <span>{i}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
