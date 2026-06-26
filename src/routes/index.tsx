import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Stethoscope, ClipboardList, HandHeart, Activity, Video, Home as HomeIcon, MapPin, ShieldCheck, Sparkles, Star, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONDITIONS, TREATMENTS, SITE } from "@/lib/site";
import heroDoctor from "@/assets/hero-doctor.jpg";
import clinicInterior from "@/assets/clinic-interior.jpg";
import onlineConsult from "@/assets/online-consult.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aarogya Clinic — Best Physiotherapist in Delhi | Online Pan-India" },
      {
        name: "description",
        content:
          "Delhi's trusted physiotherapy clinic. Expert care for back pain, sports injuries, post-surgical & neuro rehab. In-clinic, home visits & online consultations across India.",
      },
      { property: "og:title", content: "Aarogya Clinic — Best Physiotherapist in Delhi" },
      { property: "og:description", content: "Healing pain. Restoring life. In-clinic Delhi · Online Pan-India." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const trust = [
  { k: "10,000+", v: "Patients Healed" },
  { k: "15+", v: "Years Experience" },
  { k: "98%", v: "Success Rate" },
  { k: "4.9★", v: "Patient Rating" },
];

const steps = [
  { icon: Stethoscope, title: "Assessment", desc: "A thorough exam to pinpoint the real source of your pain." },
  { icon: ClipboardList, title: "Personalised Plan", desc: "A custom protocol tailored to your body, goals, and lifestyle." },
  { icon: HandHeart, title: "Active Treatment", desc: "Hands-on therapy combined with modern modalities." },
  { icon: Activity, title: "Full Recovery", desc: "Progressive rehab to prevent recurrence and restore strength." },
];

const testimonials = [
  { name: "Priya S.", city: "Gurugram", condition: "Slip Disc", quote: "After months of pain and two opinions for surgery, I avoided the OT thanks to this team. Six weeks and I was walking pain-free." },
  { name: "Rajeev M.", city: "South Delhi", condition: "Frozen Shoulder", quote: "I had given up reaching for the top shelf. Within a month I was back at badminton. Phenomenal care, every single session." },
  { name: "Ananya K.", city: "Bengaluru (Online)", condition: "Postpartum Back Pain", quote: "Pan-India consultations are genuine. The exercise plan and video reviews felt as personal as visiting in person." },
  { name: "Vikram R.", city: "Noida", condition: "ACL Rehab", quote: "Returned to playing cricket six months post-surgery — stronger than before. The protocols are rigorous and evidence-based." },
];

function Home() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-ivory via-background to-background">
        <div className="absolute -top-32 -right-32 size-[480px] rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        <div className="absolute top-40 -left-20 size-[360px] rounded-full bg-coral/10 blur-3xl pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-5 md:px-8 pt-10 md:pt-20 pb-16 md:pb-24 grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-16 items-center">
          <div className="animate-fade-up">
            <p className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/25 bg-primary/5 text-primary text-xs font-mono uppercase tracking-widest">
              <Sparkles className="size-3.5" /> Delhi · Pan-India Online
            </p>
            <h1 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-[64px] leading-[1.04] text-foreground">
              Delhi's most trusted{" "}
              <span className="gradient-text">physiotherapist</span> — healing pain, restoring life.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
              Expert physiotherapy for back pain, sports injuries, neurological conditions and more. In-clinic visits in Delhi · Online consultations across India.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/book-appointment">
                <Button variant="coral" size="xl" className="rounded-full">
                  Book Appointment <ArrowRight className="size-4" />
                </Button>
              </Link>
              <a href={SITE.phoneHref}>
                <Button variant="outline" size="xl" className="rounded-full border-foreground/15 hover:bg-foreground hover:text-background">
                  <Phone className="size-4" /> {SITE.phone}
                </Button>
              </a>
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><span className="text-success">✓</span> 10,000+ patients healed</li>
              <li className="flex items-center gap-2"><span className="text-success">✓</span> Home visits in Delhi NCR</li>
              <li className="flex items-center gap-2"><span className="text-success">✓</span> Online consultations Pan-India</li>
            </ul>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden shadow-[var(--shadow-elegant)]">
              <img
                src={heroDoctor}
                alt="Physiotherapist treating a senior patient at Aarogya Clinic, Delhi"
                width={1024}
                height={1280}
                className="size-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/35 via-transparent to-transparent" />
            </div>

            <div className="absolute -left-4 md:-left-8 bottom-8 glass rounded-2xl px-5 py-4 shadow-[var(--shadow-soft)] animate-float-slow">
              <div className="flex items-center gap-3">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-coral text-coral" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-foreground">4.9 · 500+ Reviews</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Verified by Google & Practo</p>
            </div>

            <div className="absolute -right-3 md:-right-6 top-10 glass rounded-2xl px-4 py-3 shadow-[var(--shadow-soft)]">
              <p className="text-[11px] font-mono uppercase tracking-widest text-primary">Today's slots</p>
              <p className="text-sm font-semibold text-foreground mt-0.5">3 openings · Book in 30s</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CONDITIONS ============ */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-primary">Conditions we treat</p>
            <h2 className="mt-3 font-serif text-3xl md:text-5xl text-foreground">What's causing your pain? We have the answer.</h2>
            <p className="mt-4 text-muted-foreground">From everyday aches to complex post-surgical rehab — we've helped thousands recover with evidence-based, personalised care.</p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CONDITIONS.map((c, i) => (
              <Link
                key={c.name}
                to="/conditions"
                className="group relative p-7 rounded-3xl bg-card border border-border hover-lift"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <span className="text-3xl">{c.icon}</span>
                <h3 className="mt-4 font-serif text-xl text-foreground">{c.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  Explore treatment <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 4-STEP PROCESS ============ */}
      <section className="py-20 md:py-28 bg-ivory">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-primary">Our process</p>
            <h2 className="mt-3 font-serif text-3xl md:text-5xl text-foreground">From pain to full recovery — in 4 steps.</h2>
          </div>

          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            <div className="hidden lg:block absolute top-7 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-primary/0 via-primary/40 to-primary/0" />
            {steps.map((s, i) => (
              <div key={s.title} className="relative p-6 rounded-2xl bg-card border border-border text-center">
                <div className="mx-auto h-14 w-14 rounded-2xl bg-gradient-to-br from-primary to-primary-glow text-primary-foreground grid place-items-center shadow-[var(--shadow-soft)]">
                  <s.icon className="size-6" />
                </div>
                <p className="mt-4 text-xs font-mono uppercase tracking-widest text-muted-foreground">Step {i + 1}</p>
                <h3 className="mt-1 font-serif text-xl text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TREATMENTS ============ */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-widest text-primary">Featured treatments</p>
              <h2 className="mt-3 font-serif text-3xl md:text-5xl text-foreground">Evidence-based therapies that actually work.</h2>
            </div>
            <Link to="/treatments">
              <Button variant="ghost" className="rounded-full">View all treatments <ArrowRight className="size-4" /></Button>
            </Link>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TREATMENTS.map((t) => (
              <div key={t.name} className="group p-7 rounded-3xl bg-gradient-to-br from-background to-ivory border border-border hover-lift">
                <div className="h-10 w-10 rounded-xl bg-primary/10 grid place-items-center text-primary mb-4">
                  <HandHeart className="size-5" />
                </div>
                <h3 className="font-serif text-xl text-foreground">{t.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-background to-ivory">
        <div className="mx-auto max-w-7xl px-5 md:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative">
            <div className="aspect-[5/6] rounded-[28px] overflow-hidden shadow-[var(--shadow-elegant)]">
              <img src={clinicInterior} alt="Aarogya Clinic interior in Delhi" loading="lazy" width={1280} height={900} className="size-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-2 md:-right-8 glass rounded-2xl p-5 shadow-[var(--shadow-soft)]">
              <p className="font-mono text-[11px] uppercase tracking-widest text-primary">Experience</p>
              <p className="font-serif text-3xl text-foreground leading-none mt-1">15+ years</p>
              <p className="text-xs text-muted-foreground mt-1">BPT · MPT (Delhi University)</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-primary">Why choose us</p>
            <h2 className="mt-3 font-serif text-3xl md:text-5xl text-foreground">Premium care, with the warmth of a family doctor.</h2>
            <ul className="mt-8 space-y-4">
              {[
                "BPT + MPT qualified — Delhi University",
                "Evidence-based, personalised treatment plans",
                "Advanced modalities: LASER, Ultrasound, IFT, TENS",
                "Home visits across Delhi NCR",
                "Online video consultations across India",
                "Transparent pricing — no hidden charges",
              ].map((p) => (
                <li key={p} className="flex gap-3 items-start">
                  <ShieldCheck className="size-5 text-success shrink-0 mt-0.5" />
                  <span className="text-foreground/85">{p}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {trust.map((s) => (
                <div key={s.v} className="p-4 rounded-2xl bg-card border border-border text-center">
                  <p className="font-serif text-2xl md:text-3xl text-primary">{s.k}</p>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground mt-1">{s.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ ONLINE BANNER ============ */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-primary to-primary-glow text-primary-foreground p-10 md:p-16 grid lg:grid-cols-2 gap-10 items-center">
            <div className="absolute -top-32 -right-20 size-[420px] rounded-full bg-coral/30 blur-3xl pointer-events-none" />
            <div className="relative">
              <p className="text-xs font-mono uppercase tracking-widest text-primary-foreground/80">Online Consultation</p>
              <h2 className="mt-3 font-serif text-3xl md:text-5xl">Can't visit the clinic? We come to you — digitally.</h2>
              <p className="mt-5 text-primary-foreground/85 max-w-xl">
                A focused 30-minute video consultation, a custom exercise programme, and follow-up reviews — wherever you are in India.
              </p>
              <ul className="mt-7 space-y-3 text-primary-foreground/90">
                <li className="flex gap-3"><Video className="size-5 mt-0.5" /> 1. Book a slot online</li>
                <li className="flex gap-3"><MapPin className="size-5 mt-0.5" /> 2. Join a secure video call</li>
                <li className="flex gap-3"><HomeIcon className="size-5 mt-0.5" /> 3. Get your treatment plan + video exercises</li>
              </ul>
              <Link to="/book-appointment" className="inline-block mt-8">
                <Button variant="coral" size="xl" className="rounded-full">Book online consultation <ArrowRight className="size-4" /></Button>
              </Link>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img src={onlineConsult} alt="Online physiotherapy consultation" loading="lazy" width={1024} height={768} className="size-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="py-20 md:py-28 bg-ivory">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-primary">Patient stories</p>
            <h2 className="mt-3 font-serif text-3xl md:text-5xl text-foreground">Real stories. Real recovery.</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-2 gap-5">
            {testimonials.map((t) => (
              <figure key={t.name} className="p-7 rounded-3xl glass">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-coral text-coral" />
                  ))}
                </div>
                <blockquote className="mt-4 text-foreground/85 leading-relaxed">"{t.quote}"</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-primary-glow text-primary-foreground grid place-items-center font-semibold">
                    {t.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                  </span>
                  <div>
                    <p className="font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.city} · {t.condition}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-5 md:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-5xl text-foreground">Take the first step toward a pain-free life.</h2>
          <p className="mt-5 text-muted-foreground max-w-2xl mx-auto">Book a consultation today — in-clinic, home visit, or online. We'll be in touch within an hour to confirm.</p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <Link to="/book-appointment">
              <Button variant="coral" size="xl" className="rounded-full">Book your appointment <ArrowRight className="size-4" /></Button>
            </Link>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="xl" className="rounded-full">Chat on WhatsApp</Button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
