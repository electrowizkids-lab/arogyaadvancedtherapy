import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Phone, Mail, MapPin, Clock, MessageCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Aarogya Clinic — Delhi Physiotherapy" },
      { name: "description", content: "Call, WhatsApp or email us. Visit our Delhi clinic. We respond within an hour during clinic hours." },
      { property: "og:title", content: "Contact Aarogya Clinic" },
      { property: "og:description", content: "Reach the Aarogya Clinic team in Delhi." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const ContactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Invalid email").max(200),
  phone: z.string().regex(/^\+?[0-9\s-]{10,15}$/, "Enter a valid phone"),
  subject: z.string().min(1, "Pick a subject"),
  message: z.string().trim().min(10, "Tell us a little more").max(2000),
});

function Contact() {
  const [loading, setLoading] = useState(false);

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>We respond within <span className="gradient-text">an hour</span>.</>}
        subtitle="Call, WhatsApp, email or visit the clinic — whichever suits you best."
      />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8 grid lg:grid-cols-[1.1fr_1fr] gap-12">
          <form
            className="p-7 md:p-9 rounded-3xl bg-card border border-border space-y-5"
            onSubmit={async (e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              const parsed = ContactSchema.safeParse(Object.fromEntries(fd));
              if (!parsed.success) {
                toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
                return;
              }
              setLoading(true);
              await new Promise((r) => setTimeout(r, 700));
              setLoading(false);
              toast.success("Message sent! We'll reach out shortly.");
              (e.target as HTMLFormElement).reset();
            }}
          >
            <h2 className="font-serif text-2xl text-foreground">Send us a message</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" name="name" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" name="phone" required placeholder="+91 …" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="subject">Subject</Label>
              <Select name="subject" defaultValue="Appointment">
                <SelectTrigger><SelectValue placeholder="Select a topic" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Appointment">Book an appointment</SelectItem>
                  <SelectItem value="Home Visit">Home visit</SelectItem>
                  <SelectItem value="Online Consultation">Online consultation</SelectItem>
                  <SelectItem value="Query">General query</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" rows={5} required />
            </div>
            <Button type="submit" variant="coral" size="lg" className="w-full rounded-full" disabled={loading}>
              {loading ? <><Loader2 className="size-4 animate-spin" /> Sending…</> : "Send message"}
            </Button>
          </form>

          <aside className="space-y-5">
            <div className="p-7 rounded-3xl bg-gradient-to-br from-primary to-primary-glow text-primary-foreground">
              <h3 className="font-serif text-2xl">Reach us directly</h3>
              <ul className="mt-6 space-y-4 text-primary-foreground/95">
                <li className="flex gap-3"><Phone className="size-5 mt-0.5" /><a href={SITE.phoneHref}>{SITE.phone}</a></li>
                <li className="flex gap-3"><Mail className="size-5 mt-0.5" /><a href={SITE.emailHref}>{SITE.email}</a></li>
                <li className="flex gap-3"><MapPin className="size-5 mt-0.5" />{SITE.address}</li>
                <li className="flex gap-3"><Clock className="size-5 mt-0.5" />{SITE.hours}</li>
              </ul>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex">
                <Button variant="coral" size="lg" className="rounded-full"><MessageCircle className="size-4" /> Chat on WhatsApp</Button>
              </a>
            </div>
            <div className="rounded-3xl overflow-hidden border border-border aspect-[4/3]">
              <iframe
                title="Aarogya Clinic location"
                src="https://www.google.com/maps?q=Connaught+Place+New+Delhi&output=embed"
                width="100%" height="100%" style={{ border: 0 }} loading="lazy"
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
