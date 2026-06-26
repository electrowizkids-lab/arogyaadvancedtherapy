import { createFileRoute, Link } from "@tanstack/react-router";
import { Home, MapPin, Briefcase, Clock } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/home-visit")({
  head: () => ({
    meta: [
      { title: "Home Visit Physiotherapy in Delhi NCR — Aarogya Clinic" },
      { name: "description", content: "Expert physiotherapist visits your home in Delhi NCR — South Delhi, Gurugram, Noida, Faridabad, Ghaziabad. Portable equipment, personalised care." },
      { property: "og:title", content: "Home Visit Physiotherapy in Delhi NCR" },
      { property: "og:description", content: "Premium physiotherapy at home across Delhi NCR — portable equipment, personalised care." },
    ],
    links: [{ rel: "canonical", href: "/home-visit" }],
  }),
  component: HomeVisit,
});

const areas = ["South Delhi", "North Delhi", "Gurugram", "Noida", "Faridabad", "Ghaziabad", "Dwarka", "Greater Noida"];

function HomeVisit() {
  return (
    <>
      <PageHero
        eyebrow="Home Visit · Delhi NCR"
        title={<>Recovery, <span className="gradient-text">delivered to your door</span>.</>}
        subtitle="When mobility is limited or commute is a hurdle, we bring the clinic to you — full assessment, hands-on therapy, and portable equipment."
        cta={{ to: "/book-appointment", label: "Book a home visit" }}
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8 grid md:grid-cols-3 gap-5">
          {[
            { icon: Home, title: "Comfort of home", desc: "No commute, no wait rooms — therapy in your own space." },
            { icon: Briefcase, title: "Portable clinical kit", desc: "Ultrasound, TENS/IFT, mobilisation tools — brought to you." },
            { icon: Clock, title: "60-minute focused sessions", desc: "Full assessment, hands-on therapy, and exercise coaching." },
          ].map((c) => (
            <div key={c.title} className="p-7 rounded-3xl bg-card border border-border">
              <div className="h-11 w-11 rounded-xl bg-primary/10 text-primary grid place-items-center mb-4">
                <c.icon className="size-5" />
              </div>
              <h3 className="font-serif text-xl text-foreground">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-24 bg-ivory">
        <div className="mx-auto max-w-6xl px-5 md:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-primary">Coverage area</p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl">Across Delhi NCR.</h2>
            <p className="mt-4 text-muted-foreground">We cover all of Delhi and most NCR neighbourhoods. Outside this zone? Ask us — we'll do our best.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {areas.map((a) => (
                <span key={a} className="px-3 py-1.5 rounded-full bg-card border border-border text-sm flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-primary" /> {a}
                </span>
              ))}
            </div>
            <div className="mt-8">
              <Link to="/book-appointment"><Button variant="coral" size="xl" className="rounded-full">Schedule home visit</Button></Link>
            </div>
          </div>
          <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-primary/15 to-coral/10 border border-border grid place-items-center">
            <MapPin className="size-20 text-primary/40" />
          </div>
        </div>
      </section>
    </>
  );
}
