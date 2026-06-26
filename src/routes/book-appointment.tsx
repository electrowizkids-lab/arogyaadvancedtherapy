import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Home, Hospital, Loader2, Video, CalendarCheck } from "lucide-react";
import { toast } from "sonner";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { CONDITIONS, SITE } from "@/lib/site";
import { confirmAppointment, fetchAvailableSlots, type SimpleSlot, ApiError } from "@/lib/api";

export const Route = createFileRoute("/book-appointment")({
  head: () => ({
    meta: [
      { title: "Book a Physiotherapy Appointment — Aarogya Clinic Delhi" },
      { name: "description", content: "Book your physiotherapy appointment in 60 seconds. In-clinic Delhi, home visit across NCR, or online consultation Pan-India." },
      { property: "og:title", content: "Book Appointment — Aarogya Clinic" },
      { property: "og:description", content: "Book in 60 seconds. In-clinic · Home visit · Online." },
    ],
    links: [{ rel: "canonical", href: "/book-appointment" }],
  }),
  component: BookAppointment,
});

type ServiceType = "in_clinic" | "home_visit" | "online";

const SERVICES: { id: ServiceType; title: string; sub: string; icon: any }[] = [
  { id: "in_clinic", title: "In-Clinic Visit", sub: "Delhi", icon: Hospital },
  { id: "home_visit", title: "Home Visit", sub: "Delhi NCR", icon: Home },
  { id: "online", title: "Online Consultation", sub: "Pan-India", icon: Video },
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

function BookAppointment() {
  const [step, setStep] = useState(1);
  const [service, setService] = useState<ServiceType | null>(null);
  const [condition, setCondition] = useState<string>("");
  const [symptoms, setSymptoms] = useState("");
  const [date, setDate] = useState<string>("");
  const [selectedSlot, setSelectedSlot] = useState<SimpleSlot | null>(null);
  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    email: "",
    age: "",
    gender: "" as "" | "male" | "female" | "other",
    city: "",
    address: "",
    previous_treatment: false,
    referral_source: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const dates = useUpcomingDates(14);

  // Live slots from Hostinger MySQL via get-slots.php
  const [dbSlots, setDbSlots] = useState<SimpleSlot[] | null>(null);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setSlotsLoading(true);
    fetchAvailableSlots()
      .then((s) => { if (active) { setDbSlots(s); setSlotsError(null); } })
      .catch((e) => { if (active) setSlotsError(e?.message ?? "Failed to load slots"); })
      .finally(() => { if (active) setSlotsLoading(false); });
    return () => { active = false; };
  }, []);

  const formatSlot = (iso: string) =>
    new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const slotsForDate = useMemo(() => {
    if (!dbSlots || !date) return [] as SimpleSlot[];
    return dbSlots.filter((s) => {
      const d = new Date(s.slot_time);
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      return iso === date;
    });
  }, [dbSlots, date]);

  const { morningSlots, eveningSlots } = useMemo(() => {
    const m: SimpleSlot[] = [], e: SimpleSlot[] = [];
    for (const s of slotsForDate) {
      (new Date(s.slot_time).getHours() < 13 ? m : e).push(s);
    }
    return { morningSlots: m, eveningSlots: e };
  }, [slotsForDate]);

  const next = () => setStep((s) => Math.min(4, s + 1));
  const back = () => setStep((s) => Math.max(1, s - 1));

  const canNext1 = !!service;
  const canNext2 = !!condition;
  const canNext3 = !!date && !!selectedSlot;

  async function refreshSlots() {
    setSlotsLoading(true);
    try {
      const s = await fetchAvailableSlots();
      setDbSlots(s);
      setSlotsError(null);
    } catch (e: any) {
      setSlotsError(e?.message ?? "Failed to refresh slots");
    } finally {
      setSlotsLoading(false);
    }
  }

  async function handleSubmit() {
    if (!service || !selectedSlot) {
      toast.error("Please select an available time slot.");
      return;
    }
    if (!form.full_name || !form.phone || !form.email) {
      toast.error("Please fill name, phone and email.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await confirmAppointment({
        slot_id: selectedSlot.id,
        service_type: service,
        condition: condition || null,
        symptoms: symptoms || null,
        full_name: form.full_name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        age: form.age ? Number(form.age) : null,
        gender: form.gender || null,
        city: form.city || null,
        address: form.address || null,
        previous_treatment: form.previous_treatment,
        referral_source: form.referral_source || null,
      });
      setConfirmation(res.confirmation);
      setStep(5);
    } catch (e: any) {
      if (e instanceof ApiError && e.status === 409) {
        toast.error("That slot was just taken by someone else. Please pick another time.");
        setSelectedSlot(null);
        await refreshSlots();
      } else {
        toast.error(e?.message ?? "Booking failed. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <section className="min-h-[80vh] grid place-items-center px-5 py-20 bg-gradient-to-b from-ivory to-background">
        <div className="max-w-xl w-full text-center p-10 rounded-3xl bg-card border border-border shadow-[var(--shadow-elegant)] animate-fade-up">
          <div className="mx-auto h-16 w-16 rounded-full bg-success/15 text-success grid place-items-center">
            <CheckCircle2 className="size-9" />
          </div>
          <h1 className="mt-6 font-serif text-3xl md:text-4xl">You're booked in!</h1>
          <p className="mt-3 text-muted-foreground">We'll confirm shortly on WhatsApp and email.</p>
          <p className="mt-6 inline-block px-4 py-2 rounded-full bg-ivory border border-border font-mono text-sm">
            Confirmation · <span className="text-primary">{confirmation}</span>
          </p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
              <Button variant="coral" size="lg" className="rounded-full">Open WhatsApp</Button>
            </a>
            <a href="/">
              <Button variant="outline" size="lg" className="rounded-full">Back to home</Button>
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Book Appointment"
        title={<>Booked in <span className="gradient-text">under a minute</span>.</>}
        subtitle="Pick a service, a time that works, and we'll handle the rest. We confirm every booking personally."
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
                <h2 className="font-serif text-2xl md:text-3xl">Pick a date & time</h2>
                <div>
                  <Label className="mb-3 block">Available dates</Label>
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
                  <div className="space-y-4 animate-fade-up">
                    {slotsLoading && (
                      <p className="text-sm text-muted-foreground">Loading available times…</p>
                    )}
                    {slotsError && (
                      <p className="text-xs text-destructive">
                        Couldn't reach booking API: {slotsError}
                      </p>
                    )}
                    {!slotsLoading && !slotsError && slotsForDate.length === 0 && (
                      <p className="text-sm text-muted-foreground">
                        No slots available for this date. Please pick another date or contact us on WhatsApp.
                      </p>
                    )}
                    {morningSlots.length > 0 && (
                      <div>
                        <Label className="mb-3 block">Morning</Label>
                        <div className="flex flex-wrap gap-2">
                          {morningSlots.map((s) => (
                            <button key={s.id} type="button" onClick={() => setSelectedSlot(s)} className={cn("px-4 py-2 rounded-full border text-sm transition-all", selectedSlot?.id === s.id ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary/40")}>{formatSlot(s.slot_time)}</button>
                          ))}
                        </div>
                      </div>
                    )}
                    {eveningSlots.length > 0 && (
                      <div>
                        <Label className="mb-3 block">Evening</Label>
                        <div className="flex flex-wrap gap-2">
                          {eveningSlots.map((s) => (
                            <button key={s.id} type="button" onClick={() => setSelectedSlot(s)} className={cn("px-4 py-2 rounded-full border text-sm transition-all", selectedSlot?.id === s.id ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary/40")}>{formatSlot(s.slot_time)}</button>
                          ))}
                        </div>
                      </div>
                    )}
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
                    <Label>Email</Label>
                    <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Age</Label>
                    <Input type="number" min={1} max={120} value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Gender</Label>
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
                    <Label>City / State</Label>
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
                  <div>⏰ {selectedSlot ? formatSlot(selectedSlot.slot_time) : "—"}</div>
                  <div>🩺 {condition || "—"}</div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 flex justify-between gap-3">
            <Button variant="ghost" onClick={back} disabled={step === 1} className="rounded-full">
              <ArrowLeft className="size-4" /> Back
            </Button>
            {step < 4 ? (
              <Button
                variant="coral"
                size="lg"
                className="rounded-full"
                onClick={next}
                disabled={(step === 1 && !canNext1) || (step === 2 && !canNext2) || (step === 3 && !canNext3)}
              >
                Continue <ArrowRight className="size-4" />
              </Button>
            ) : (
              <Button variant="coral" size="lg" className="rounded-full" onClick={handleSubmit} disabled={submitting}>
                {submitting ? <><Loader2 className="size-4 animate-spin" /> Confirming…</> : <>Confirm booking <ArrowRight className="size-4" /></>}
              </Button>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
