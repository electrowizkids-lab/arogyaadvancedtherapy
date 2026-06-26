import { createFileRoute, Link } from "@tanstack/react-router";
import { Video, FileText, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import onlineConsult from "@/assets/online-consult.jpg";

export const Route = createFileRoute("/online-consultation")({
  head: () => ({
    meta: [
      { title: "Online Physiotherapy Consultation — Pan-India | Aarogya Clinic" },
      { name: "description", content: "Get expert physiotherapy advice from anywhere in India via secure video consultation, personalised exercise plan and follow-up reviews." },
      { property: "og:title", content: "Online Physiotherapy Consultation — Pan-India" },
      { property: "og:description", content: "Video consultation, exercise plan, follow-up reviews — wherever you are in India." },
    ],
    links: [{ rel: "canonical", href: "/online-consultation" }],
  }),
  component: OnlineConsult,
});

function OnlineConsult() {
  return (
    <>
      <PageHero
        eyebrow="Online Consultation · Pan-India"
        title={<>Expert physiotherapy, <span className="gradient-text">delivered anywhere</span>.</>}
        subtitle="A focused 30-minute video consultation, a custom exercise programme delivered as videos, and two weeks of WhatsApp follow-up — no matter which city you're in."
        cta={{ to: "/book-appointment", label: "Book your video consultation" }}
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <img src={onlineConsult} alt="Online physiotherapy consultation" loading="lazy" width={1024} height={768} className="rounded-3xl shadow-[var(--shadow-elegant)] aspect-[4/3] object-cover" />
          <div className="space-y-7">
            {[
              { icon: Video, title: "1. Book a slot online", desc: "Pick a time that suits you. Pay the consultation fee securely after the call." },
              { icon: MessageCircle, title: "2. Join a secure video call", desc: "Detailed assessment, posture analysis, demonstration of test movements." },
              { icon: FileText, title: "3. Get a personalised plan", desc: "A PDF treatment plan plus video exercises in your inbox the same day." },
            ].map((s) => (
              <div key={s.title} className="flex gap-5">
                <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary grid place-items-center shrink-0">
                  <s.icon className="size-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-foreground">{s.title}</h3>
                  <p className="mt-1 text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-ivory">
        <div className="mx-auto max-w-4xl px-5 md:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-5xl">Ideal for</h2>
          <p className="mt-4 text-muted-foreground">Out-of-Delhi patients · Elderly patients with mobility issues · Post-surgical patients in recovery · Busy professionals who can't visit a clinic</p>
          <div className="mt-10">
            <Link to="/book-appointment"><Button variant="coral" size="xl" className="rounded-full">Book online consultation</Button></Link>
          </div>
        </div>
      </section>
    </>
  );
}
