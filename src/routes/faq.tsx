import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Physiotherapy FAQs — Aarogya Clinic Delhi" },
      { name: "description", content: "Answers to the most common questions about physiotherapy, appointments, home visits, online consultations and insurance." },
      { property: "og:title", content: "Physiotherapy FAQs — Aarogya Clinic" },
      { property: "og:description", content: "Common questions about appointments, treatments, home visits and online consultations." },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: FAQ,
});

const faqs = [
  { q: "Do I need a doctor's referral to see a physiotherapist?", a: "No. You can book directly. We'll do a complete assessment, and if we feel you need imaging or specialist input, we'll refer you." },
  { q: "How long is the first appointment?", a: "Plan for about 45–60 minutes. This covers a detailed history, hands-on assessment, your first session, and a personalised plan." },
  { q: "How many sessions will I need?", a: "Most patients see meaningful improvement in 4–6 sessions. Chronic or post-surgical cases often need a structured 6–12 week program." },
  { q: "Will the treatment hurt?", a: "Therapy should never be painful. Some hands-on work can feel intense, but it stays within your comfort zone. We always check in." },
  { q: "Do you accept insurance?", a: "We provide GST invoices that most reimbursement plans accept. We currently don't accept direct cashless billing." },
  { q: "How does online consultation work?", a: "Book a slot, join a secure video call, and receive a written plan plus exercise videos the same day. Two weeks of WhatsApp follow-up are included." },
  { q: "Which areas are covered for home visits?", a: "All of Delhi, plus Gurugram, Noida, Faridabad, Ghaziabad and Dwarka. Outside this zone, please ask." },
  { q: "What equipment do you bring on home visits?", a: "Portable ultrasound, TENS/IFT, mobilisation tools, resistance bands and assessment tools — almost everything we use at the clinic." },
  { q: "Can physiotherapy help me avoid surgery?", a: "Many cases — especially disc issues, knee osteoarthritis and rotator cuff tears — respond beautifully to conservative care. We'll be honest if surgery is the better option." },
  { q: "Do you treat children?", a: "Yes. We have experience in paediatric developmental conditions, torticollis, and sports-related injuries in young athletes." },
];

function FAQ() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title={<>Questions, <span className="gradient-text">answered honestly</span>.</>}
        subtitle="If you don't see your question, message us on WhatsApp — we usually reply within minutes during clinic hours."
      />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`q${i}`} className="rounded-2xl border border-border bg-card px-5">
                <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-12 text-center">
            <Link to="/contact"><Button variant="coral" size="xl" className="rounded-full">Still have a question? Contact us</Button></Link>
          </div>
        </div>
      </section>
    </>
  );
}
