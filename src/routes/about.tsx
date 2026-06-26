import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, GraduationCap, Heart, Users } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import heroDoctor from "@/assets/hero-doctor.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Aarogya Clinic — Our Story & Mission" },
      { name: "description", content: "Founded in Delhi with a Pan-India mission — to make evidence-based physiotherapy accessible, personal, and life-changing." },
      { property: "og:title", content: "About Aarogya Clinic" },
      { property: "og:description", content: "Delhi-born, Pan-India physiotherapy clinic with 15+ years of experience and 10,000+ patients healed." },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title={<>Delhi-born care, with a <span className="gradient-text">Pan-India mission</span>.</>}
        subtitle="Aarogya Clinic was founded on a simple belief: physiotherapy should be evidence-based, deeply personal, and accessible — whether you live in Connaught Place or Coimbatore."
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <img src={heroDoctor} alt="Lead physiotherapist at Aarogya Clinic" loading="lazy" width={1024} height={1280} className="rounded-[28px] shadow-[var(--shadow-elegant)] aspect-[4/5] object-cover" />
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-primary">Lead Physiotherapist</p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl">15+ years. 10,000+ patients. One philosophy.</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              I trained at Delhi University (BPT, MPT) and have spent the last 15 years working with everyone from
              international athletes returning from ACL surgery to grandparents rediscovering the joy of a morning walk.
              The common thread? A relentless focus on the root cause — not the symptom — and a treatment plan you can
              actually follow.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We opened Aarogya so this care could reach more people — at the clinic, at home in Delhi NCR, and via
              secure online consultations across India.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { icon: GraduationCap, k: "BPT · MPT", v: "Delhi University" },
                { icon: Award, k: "15+ Years", v: "Clinical practice" },
                { icon: Users, k: "10,000+", v: "Patients healed" },
                { icon: Heart, k: "98%", v: "Success rate" },
              ].map((s) => (
                <div key={s.k} className="p-4 rounded-2xl bg-card border border-border">
                  <s.icon className="size-5 text-primary" />
                  <p className="mt-2 font-serif text-lg text-foreground">{s.k}</p>
                  <p className="text-xs text-muted-foreground">{s.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-ivory">
        <div className="mx-auto max-w-6xl px-5 md:px-8 grid md:grid-cols-3 gap-5">
          {[
            { title: "Our mission", body: "Make personalised, evidence-based physiotherapy accessible to every Indian — without the wait, the noise, or the upsell." },
            { title: "Our promise", body: "An honest assessment, transparent pricing, and a treatment plan grounded in modern research — never in fear." },
            { title: "Our values", body: "Listen first. Treat root causes. Respect your time. Measure outcomes. Improve every visit." },
          ].map((v) => (
            <div key={v.title} className="p-7 rounded-3xl bg-card border border-border">
              <h3 className="font-serif text-xl text-foreground">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 text-center">
          <Link to="/book-appointment"><Button variant="coral" size="xl" className="rounded-full">Book a session with us</Button></Link>
        </div>
      </section>
    </>
  );
}
