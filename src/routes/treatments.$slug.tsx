import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Clock, Sparkles, ListChecks } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { getTreatmentBySlug, TREATMENTS_DETAIL, type TreatmentDetail } from "@/lib/treatments-data";
import { getConditionBySlug } from "@/lib/conditions-data";

export const Route = createFileRoute("/treatments/$slug")({
  loader: ({ params }) => {
    const treatment = getTreatmentBySlug(params.slug);
    if (!treatment) throw notFound();
    return { treatment };
  },
  head: ({ loaderData, params }) => {
    const t = loaderData?.treatment;
    const title = t ? `${t.name} — Modern Physiotherapy in Delhi | Aarogya Clinic` : "Treatment — Aarogya Clinic";
    const desc = t ? `${t.shortDesc} Experience ${t.name.toLowerCase()} at Aarogya Clinic — evidence-based, safe and effective physiotherapy in Delhi and online.` : "";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/treatments/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/treatments/${params.slug}` }],
      scripts: t
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "MedicalTherapy",
                name: t.name,
                description: t.overview,
              }),
            },
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: t.faqs.map((f) => ({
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
      <h1 className="font-serif text-3xl">Treatment not found</h1>
      <Link to="/treatments" className="mt-6 inline-block text-primary underline">Back to all treatments</Link>
    </div>
  ),
  component: TreatmentPage,
});

function TreatmentPage() {
  const { treatment: t } = Route.useLoaderData() as { treatment: TreatmentDetail };

  return (
    <article>
      <section className="relative overflow-hidden bg-gradient-to-b from-ivory to-background">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none [background-image:radial-gradient(circle_at_1px_1px,var(--color-primary)_1px,transparent_0)] [background-size:28px_28px]" />
        <div className="relative mx-auto max-w-5xl px-5 md:px-8 py-16 md:py-24">
          <div className="text-xs font-mono uppercase tracking-widest text-primary/80 mb-4">
            <Link to="/treatments" className="hover:underline">Treatments</Link> <span className="mx-2">›</span> {t.name}
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground leading-tight">{t.name}</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl">{t.heroTagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/book-appointment"><Button variant="coral" size="lg" className="rounded-full">Book session <ArrowRight className="size-4" /></Button></Link>
            <Link to="/treatments"><Button variant="soft" size="lg" className="rounded-full">All treatments</Button></Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-5 md:px-8 py-16 md:py-20 space-y-20">
        <section>
          <SectionHeading icon={Sparkles} eyebrow="Overview" title="What it is" />
          <p className="mt-6 text-base md:text-lg text-foreground/85 leading-relaxed">{t.overview}</p>
        </section>

        <section className="grid md:grid-cols-2 gap-8">
          <div className="p-7 rounded-3xl bg-card border border-border">
            <h3 className="font-serif text-xl">How it works</h3>
            <ul className="mt-4 space-y-3">
              {t.howItWorks.map((i) => (
                <li key={i} className="flex gap-3 text-sm text-foreground/85">
                  <span className="size-1.5 rounded-full mt-2 shrink-0 bg-primary" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-7 rounded-3xl bg-card border border-border">
            <h3 className="font-serif text-xl">Best for</h3>
            <ul className="mt-4 space-y-3">
              {t.bestFor.map((i) => (
                <li key={i} className="flex gap-3 text-sm text-foreground/85">
                  <span className="size-1.5 rounded-full mt-2 shrink-0 bg-coral" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <SectionHeading icon={ListChecks} eyebrow="The experience" title="What a session looks like" />
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.sessionLook.map((s, i) => (
              <div key={s.step} className="p-6 rounded-3xl bg-gradient-to-br from-background to-ivory border border-border">
                <div className="text-xs font-mono uppercase tracking-widest text-coral">0{i + 1}</div>
                <h3 className="mt-2 font-serif text-lg">{s.step}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid md:grid-cols-[1fr_auto] items-start gap-8 p-8 md:p-10 rounded-3xl bg-primary/5 border border-primary/15">
          <div>
            <h3 className="font-serif text-2xl">Benefits</h3>
            <ul className="mt-4 space-y-3">
              {t.benefits.map((b) => (
                <li key={b} className="flex gap-3 text-sm text-foreground/85">
                  <CheckCircle2 className="size-5 text-primary shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:border-l md:pl-8 border-primary/15">
            <div className="text-xs font-mono uppercase tracking-widest text-primary/80 flex items-center gap-2"><Clock className="size-3" /> Duration</div>
            <p className="mt-2 text-sm text-foreground/85 max-w-xs">{t.duration}</p>
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="Conditions" title="Conditions we use this for" />
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {t.relatedConditions.map((slug) => {
              const c = getConditionBySlug(slug);
              if (!c) return null;
              return (
                <Link key={slug} to="/conditions/$slug" params={{ slug }} className="p-5 rounded-2xl bg-card border border-border hover-lift group">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{c.icon}</span>
                    <div className="font-serif text-base text-foreground group-hover:text-primary transition-colors">{c.name}</div>
                  </div>
                  <div className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary">Read more <ArrowRight className="size-3" /></div>
                </Link>
              );
            })}
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="FAQ" title="Common questions" />
          <Accordion type="single" collapsible className="mt-4">
            {t.faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left font-serif text-base">{f.q}</AccordionTrigger>
                <AccordionContent className="text-foreground/80 leading-relaxed">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary/80 p-10 md:p-14 text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-primary-foreground">Experience {t.name.toLowerCase()} for yourself</h2>
          <p className="mt-3 text-primary-foreground/80 max-w-xl mx-auto">Book a session at Aarogya Clinic, Delhi — or start with a free 5-minute call to discuss what's right for you.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/book-appointment"><Button variant="coral" size="xl" className="rounded-full">Book appointment</Button></Link>
            <Link to="/contact"><Button size="xl" variant="soft" className="rounded-full">Talk to us</Button></Link>
          </div>
        </section>

        <section className="border-t border-border pt-12">
          <div className="text-xs font-mono uppercase tracking-widest text-primary/80">Explore more</div>
          <h3 className="mt-2 font-serif text-2xl">Other treatments we offer</h3>
          <div className="mt-6 flex flex-wrap gap-2">
            {TREATMENTS_DETAIL.filter((x) => x.slug !== t.slug).map((x) => (
              <Link key={x.slug} to="/treatments/$slug" params={{ slug: x.slug }} className="px-4 py-2 rounded-full bg-card border border-border text-sm hover:border-primary hover:text-primary transition-colors">
                {x.name}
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
