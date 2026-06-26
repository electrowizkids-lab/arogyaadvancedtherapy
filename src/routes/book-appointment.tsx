import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Home, Hospital, Video, CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { toast } from "sonner";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { CONDITIONS, SITE } from "@/lib/site";

export const Route = createFileRoute("/book-appointment")({
  component: BookAppointment,
});

type ServiceType = "in_clinic" | "home_visit" | "online";

const SERVICES: { id: ServiceType; title: string; sub: string; icon: any }[] = [
  { id: "in_clinic", title: "In-Clinic Visit", sub: "Delhi", icon: Hospital },
  { id: "home_visit", title: "Home Visit", sub: "Delhi NCR", icon: Home },
  { id: "online", title: "Online Consultation", sub: "Pan-India", icon: Video },
];

const TIME_PREFERENCES = [
  "Morning (9 AM – 12 PM)",
  "Afternoon (12 PM – 4 PM)",
  "Evening (4 PM – 7 PM)",
];

function useUpcomingDates(days = 14) {
  return useMemo(() => {
    const out: Date[] = [];
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    for (let i = 0; i < days; i++) {
      const x = new Date(d);
      x.setDate(d.getDate() + i);
      if (x.getDay() !== 0) out.push(x); // skip Sundays
    }
    return out;
  }, [days]);
}

// Build the WhatsApp deep link from the clinic number + a pre-filled message.
function buildWhatsAppLink(message: string) {
  // Extract just the digits from the configured WhatsApp link / phone.
  const digits = SITE.whatsapp.replace(/\D/g, "").replace(/^0+/, "");
  const number = digits || SITE.phoneHref.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function BookAppointment() {
  const [step, setStep] = useState(1);
  const [service, setService] = useState<ServiceType | null>(null);
  const [condition, setCondition] = useState<string>("");
  const [symptoms, setSymptoms] = useState("");
  const [date, setDate] = useState<string>("");
  const [timePref, setTimePref] = useState<string>("");
  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    email: "",
    age: "",
    gender: "" as "" | "male" | "female" | "other",
    city: "",
    address: "",
    referral_source: "",
  });

  const dates = useUpcomingDates(14);

  const next = () => setStep((s) => Math.min(4, s + 1));
  const back = () => setStep((s) => Math.max(1, s - 1));

  const canNext1 = !!service;
  const canNext2 = !!condition;
  const canNext3 = !!date && !!timePref;

  function handleConfirm() {
    if (!service) {
      toast.error("Please choose a service.");
      return;
    }
    if (!form.full_name || !form.phone) {
      toast.error("Please fill in your name and phone number.");
      return;
    }

    const serviceTitle = SERVICES.find((s) => s.id === service)?.title ?? "";
    const prettyDate = date
      ? new Date(date).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })
      : "—";

    const lines = [
      `*New Appointment Request — ${SITE.name}*`,
      ``,
      `🩺 Service: ${serviceTitle}`,
      `📅 Preferred date: ${prettyDate}`,
      `⏰ Preferred time: ${timePref || "—"}`,
      `💬 Condition: ${condition || "—"}`,
      symptoms ? `📝 Symptoms: ${symptoms}` : ``,
      ``,
      `👤 Name: ${form.full_name}`,
      `📞 Phone: ${form.phone}`,
      form.email ? `✉️ Email: ${form.email}` : ``,
      form.age ? `🎂 Age: ${form.age}` : ``,
      form.gender ? `⚧ Gender: ${form.gender}` : ``,
      form.city ? `📍 City: ${form.city}` : ``,
      service === "home_visit" && form.address ? `🏠 Address: ${form.address}` : ``,
      form.referral_source ? `🔎 Heard via: ${form.referral_source}` : ``,
    ].filter(Boolean);

    const link = buildWhatsAppLink(lines.join("\n"));
    window.open(link, "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp with your details pre-filled…");
  }

  return (
    <>
      <PageHero
        eyebrow="Book Appointment"
        title={<>Request your visit <span className="gradient-text">in under a minute</span>.</>}
        subtitle="Tell us what you need and we'll confirm your slot personally on WhatsApp or by phone."
      />

      <section className="pb-24 -mt-10">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          {/* Progress */}
          <div className="flex items-center gap-2 mb-8">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="flex-1 flex items-center gap-2">
                <span className={cn("h-8 w-8 rounded-full grid place-items-center text-xs font-semibold border", step >= n ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border")}>
                  {step > n ? <CheckCircle2 className="size-4" /> : n}
                </span>
                {n < 4 && <span className={cn("flex-1 h-px", step > n ? "bg-primary" : "bg-border")} />}
              </div>
            ))}
          </div>

          <div className="p-7 md:p-10 rounded-3xl bg-card border border-border shadow-[var(--shadow-soft)] min-h-[420px]">
            {step === 1 && (
              <div className="animate-fade-up">
                <h2 className="font-serif text-2xl md:text-3xl">Choose how you'd like to be seen</h2>
                <div className="mt-7 grid sm:grid-cols-3 gap-4">
                  {SERVICES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setService(s.id)}
                      className={cn(
                        "relative p-6 rounded-2xl border text-left transition-all",
                        service === s.id ? "border-primary bg-primary/5 shadow-[var(--shadow-soft)]" : "border-border hover:border-primary/40",
                      )}
                    >
                      <s.icon className="size-6 text-primary" />
                      <p className="mt-4 font-serif text-lg text-foreground">{s.title}</p>
                      <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mt-0.5">{s.sub}</p>
                      {service === s.id && <CheckCircle2 className="absolute top-3 right-3 size-5 text-primary" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="animate-fade-up space-y-5">
                <h2 className="font-serif text-2xl md:text-3xl">What's your concern?</h2>
                <div className="space-y-2">
                  <Label>Primary condition</Label>
                  <Select value={condition} onValueChange={setCondition}>
                    <SelectTrigger><SelectValue placeholder="Select a condition" /></SelectTrigger>
                    <SelectContent>
                      {CONDITIONS.map((c) => (
                        <SelectItem key={c.name} value={c.name}>{c.name}</SelectItem>
                      ))}
                      <SelectItem value="Other">Other / Not sure</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Briefly describe your symptoms (optional)</Label>
                  <Textarea rows={4} value={symptoms} onChange={(e) => setSymptoms(e.target.value)} placeholder="When did it start? What aggravates it? Any prior treatments?" />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="animate-fade-up space-y-6">
                <h2 className="font-serif text-2xl md:text-3xl">Pick a preferred date & time</h2>
                <div>
                  <Label className="mb-3 block">Preferred date</Label>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                    {dates.map((d) => {
                      const iso = d.toISOString().slice(0, 10);
                      const isActive = date === iso;
                      return (
                        <button
                          key={iso}
                          type="button"
                          onClick={() => setDate(iso)}
                          className={cn("py-3 rounded-xl border text-center transition-all", isActive ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border hover:border-primary/40")}
                        >
                          <span className="block text-[10px] font-mono uppercase tracking-widest">{d.toLocaleDateString("en-IN", { weekday: "short" })}</span>
                          <span className="block font-serif text-lg leading-tight">{d.getDate()}</span>
                          <span className="block text-[10px] text-muted-foreground">{d.toLocaleDateString("en-IN", { month: "short" })}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                {date && (
                  <div className="space-y-3 animate-fade-up">
                    <Label className="mb-1 block">Preferred time</Label>
                    <div className="flex flex-wrap gap-2">
                      {TIME_PREFERENCES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTimePref(t)}
                          className={cn("px-4 py-2 rounded-full border text-sm transition-all", timePref === t ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary/40")}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      We'll confirm the exact slot with you on WhatsApp.
                    </p>
                  </div>
                )}
              </div>
            )}

            {step === 4 && (
              <div className="animate-fade-up space-y-5">
                <h2 className="font-serif text-2xl md:text-3xl">Your details</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label>Full name</Label>
                    <Input value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} required />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Phone</Label>
                    <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 …" required />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Email (optional)</Label>
                    <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Age (optional)</Label>
                    <Input type="number" min={1} max={120} value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Gender (optional)</Label>
                    <Select value={form.gender} onValueChange={(v) => setForm({ ...form, gender: v as any })}>
                      <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label>City / State (optional)</Label>
                    <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
                  </div>
                </div>
                {service === "home_visit" && (
                  <div className="space-y-1.5">
                    <Label>Full address (for home visit)</Label>
                    <Textarea rows={3} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
                  </div>
                )}
                <div className="space-y-1.5">
                  <Label>How did you hear about us? (optional)</Label>
                  <Select value={form.referral_source} onValueChange={(v) => setForm({ ...form, referral_source: v })}>
                    <SelectTrigger><SelectValue placeholder="Choose one" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Google">Google search</SelectItem>
                      <SelectItem value="Instagram">Instagram</SelectItem>
                      <SelectItem value="Referral">Friend / family referral</SelectItem>
                      <SelectItem value="Doctor">Doctor referral</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="mt-5 p-5 rounded-2xl bg-ivory border border-border text-sm grid sm:grid-cols-2 gap-3">
                  <div><CalendarCheck className="size-4 text-primary inline mr-1.5" /> {SERVICES.find(s => s.id === service)?.title}</div>
                  <div>📅 {date && new Date(date).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}</div>
                  <div>⏰ {timePref || "—"}</div>
                  <div>🩺 {condition || "—"}</div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Button variant="coral" size="lg" className="rounded-full flex-1" onClick={handleConfirm}>
                    <MessageCircle className="size-4" /> Send request on WhatsApp
                  </Button>
                  <a href={SITE.phoneHref} className="flex-1">
                    <Button variant="outline" size="lg" className="rounded-full w-full">
                      <Phone className="size-4" /> Call the clinic
                    </Button>
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 flex justify-between gap-3">
            <Button variant="ghost" onClick={back} disabled={step === 1} className="rounded-full">
              <ArrowLeft className="size-4" /> Back
            </Button>
            {step < 4 && (
              <Button
                variant="coral"
                size="lg"
                className="rounded-full"
                onClick={next}
                disabled={(step === 1 && !canNext1) || (step === 2 && !canNext2) || (step === 3 && !canNext3)}
              >
                Continue <ArrowRight className="size-4" />
              </Button>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
