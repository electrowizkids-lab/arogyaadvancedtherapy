export type TreatmentDetail = {
  slug: string;
  name: string;
  shortDesc: string;
  heroTagline: string;
  overview: string;
  howItWorks: string[];
  bestFor: string[];
  sessionLook: { step: string; desc: string }[];
  benefits: string[];
  duration: string;
  faqs: { q: string; a: string }[];
  relatedConditions: string[]; // condition slugs
};

export const TREATMENTS_DETAIL: TreatmentDetail[] = [
  {
    slug: "manual-therapy",
    name: "Manual Therapy",
    shortDesc: "Hands-on mobilisation & manipulation for fast pain relief.",
    heroTagline: "The most powerful tool in physiotherapy — skilled human hands.",
    overview:
      "Manual therapy uses precise hands-on techniques — joint mobilisation, manipulation, soft-tissue release and myofascial work — to restore movement and reduce pain. It's the cornerstone of every treatment plan at Aarogya Clinic.",
    howItWorks: [
      "Targeted joint mobilisation restores normal arthrokinematics",
      "Soft-tissue techniques release muscle tension and adhesions",
      "Neural mobilisation calms irritated nerves",
      "Pain modulation through the descending inhibitory pathway",
    ],
    bestFor: [
      "Back, neck, and joint stiffness",
      "Frozen shoulder and post-surgical stiffness",
      "Headaches of cervical origin",
      "Sports recovery and muscular tightness",
    ],
    sessionLook: [
      { step: "Assessment", desc: "We palpate, test ranges and identify the specific restriction." },
      { step: "Treatment", desc: "Targeted mobilisation and soft-tissue work for 20–30 minutes." },
      { step: "Reassessment", desc: "We re-test immediately so you feel the change." },
      { step: "Home plan", desc: "Specific exercises to lock in the gains." },
    ],
    benefits: [
      "Immediate pain reduction in most cases",
      "Improved range of motion",
      "Better circulation and tissue healing",
      "No side effects when done by trained hands",
    ],
    duration: "30–45 minutes per session, typically 6–10 sessions.",
    faqs: [
      { q: "Will manual therapy hurt?", a: "It may feel intense but never sharp or unbearable. We always work within your tolerance." },
      { q: "How is it different from massage?", a: "Massage relaxes tissue; manual therapy is diagnostic and corrective — it changes joint and nerve mechanics." },
    ],
    relatedConditions: ["back-lumbar-pain", "neck-cervical-pain", "shoulder-frozen-shoulder"],
  },
  {
    slug: "dry-needling",
    name: "Dry Needling",
    shortDesc: "Trigger-point release for stubborn muscular knots.",
    heroTagline: "Reach the knot that hands can't — release pain at its source.",
    overview:
      "Dry needling uses fine, sterile filament needles inserted into trigger points to release deep muscular tension that manual therapy alone cannot reach. It's particularly effective for chronic muscular pain and stubborn referred symptoms.",
    howItWorks: [
      "Needle stimulates a local twitch response in the trigger point",
      "Releases shortened sarcomeres and restores muscle length",
      "Triggers a neurochemical pain-relief cascade",
      "Improves blood flow to the treated area",
    ],
    bestFor: [
      "Chronic neck, shoulder and back tightness",
      "Tension-type headaches",
      "Sciatica with piriformis involvement",
      "Sports recovery and overuse injuries",
    ],
    sessionLook: [
      { step: "Trigger-point mapping", desc: "Identify the precise tight bands and trigger points." },
      { step: "Sterile needling", desc: "Quick, precise insertions — usually only mildly uncomfortable." },
      { step: "Post-needling release", desc: "Gentle movement and stretching while tissue resets." },
    ],
    benefits: [
      "Fast relief for chronic muscular pain",
      "Reaches deep muscles other techniques miss",
      "Minimal soreness, often gone within 24 hours",
    ],
    duration: "20–30 minutes, typically 3–6 sessions.",
    faqs: [
      { q: "Is dry needling the same as acupuncture?", a: "Same tool, different philosophy. Dry needling is based on Western anatomy and trigger-point science." },
      { q: "Is it safe?", a: "Yes — performed by trained physiotherapists using single-use sterile needles." },
    ],
    relatedConditions: ["neck-cervical-pain", "back-lumbar-pain", "shoulder-frozen-shoulder"],
  },
  {
    slug: "electrotherapy",
    name: "Electrotherapy (TENS / IFT)",
    shortDesc: "Modulated currents for pain control & muscle activation.",
    heroTagline: "Medication-free pain relief — backed by 60+ years of evidence.",
    overview:
      "TENS and IFT use carefully modulated electrical currents to interrupt pain signals and activate dormant muscles. They're safe, non-invasive, and a staple of acute and chronic pain management.",
    howItWorks: [
      "Closes the 'pain gate' at the spinal cord level",
      "Stimulates endorphin release",
      "Re-activates muscles inhibited by pain",
      "Reduces local inflammation",
    ],
    bestFor: [
      "Acute back, neck and joint pain",
      "Sciatica and radicular symptoms",
      "Post-surgical pain and oedema",
      "Muscle re-education after injury",
    ],
    sessionLook: [
      { step: "Electrode placement", desc: "Pads positioned precisely over the target area." },
      { step: "Current modulation", desc: "Frequency and intensity tuned to your tolerance and goals." },
      { step: "Combination", desc: "Often paired with manual therapy or exercise within the same session." },
    ],
    benefits: [
      "Drug-free pain control",
      "Safe for most patients",
      "Can be combined with all other treatments",
    ],
    duration: "15–20 minutes within a session.",
    faqs: [
      { q: "Will I feel a shock?", a: "No — only a gentle tingling or rhythmic pumping sensation that's comfortable." },
      { q: "Are there any contraindications?", a: "Pacemakers, pregnancy (over abdomen), and certain skin conditions. We screen carefully." },
    ],
    relatedConditions: ["back-lumbar-pain", "sciatica-slip-disc", "knee-joint-pain", "post-surgical-rehab"],
  },
  {
    slug: "ultrasound-laser",
    name: "Ultrasound & LASER Therapy",
    shortDesc: "Deep tissue healing for tendons and soft tissue injuries.",
    heroTagline: "Heal at the cellular level — accelerate the body's own repair.",
    overview:
      "Therapeutic ultrasound and class-IV LASER deliver focused energy to deep tissues, accelerating cellular repair and reducing inflammation in tendons, ligaments and joints.",
    howItWorks: [
      "Ultrasound waves create micro-vibrations that boost cell metabolism",
      "LASER photons trigger mitochondrial activity (photobiomodulation)",
      "Increases collagen synthesis in healing tissue",
      "Reduces inflammatory mediators",
    ],
    bestFor: [
      "Tendinopathies (Achilles, tennis elbow, rotator cuff)",
      "Ligament sprains",
      "Osteoarthritic flares",
      "Slow-healing soft-tissue injuries",
    ],
    sessionLook: [
      { step: "Targeted application", desc: "Probe moved over the injured area in precise patterns." },
      { step: "Dosed delivery", desc: "Settings chosen based on tissue depth and stage of healing." },
      { step: "Combined with movement", desc: "Followed immediately by exercise to consolidate gains." },
    ],
    benefits: [
      "Painless and non-invasive",
      "Accelerates healing of stubborn injuries",
      "No downtime, no side effects",
    ],
    duration: "8–12 minutes per area, used in 6–10 sessions.",
    faqs: [
      { q: "Will I feel anything?", a: "Ultrasound feels like mild warmth; LASER feels like nothing at all." },
      { q: "Is it safe over implants?", a: "We avoid metal implants and pacemakers. Our therapists screen thoroughly." },
    ],
    relatedConditions: ["knee-joint-pain", "shoulder-frozen-shoulder", "sciatica-slip-disc", "post-surgical-rehab"],
  },
  {
    slug: "kinesio-taping",
    name: "Kinesio Taping",
    shortDesc: "Functional support during recovery & sports activity.",
    heroTagline: "Support without restriction — move freely while you heal.",
    overview:
      "Kinesio tape provides 24/7 functional support that lifts the skin to improve circulation, supports muscles without limiting movement, and gives gentle proprioceptive feedback for better posture and alignment.",
    howItWorks: [
      "Lifts the skin to decompress superficial nerves and lymphatics",
      "Provides proprioceptive cues for better posture",
      "Facilitates or inhibits muscle activity based on application",
      "Stays on for 3–5 days through showers and exercise",
    ],
    bestFor: [
      "Sports injuries and return-to-play",
      "Patellar tracking issues",
      "Postural correction",
      "Lymphatic drainage and swelling",
    ],
    sessionLook: [
      { step: "Assessment", desc: "Identify the muscle, joint or pattern to support." },
      { step: "Precise application", desc: "Tape applied with specific tension and direction for your goal." },
      { step: "Movement test", desc: "We test movement immediately so you feel the difference." },
    ],
    benefits: [
      "Continuous support between sessions",
      "Safe for most skin types",
      "Doesn't restrict normal movement",
    ],
    duration: "10 minutes to apply; lasts 3–5 days.",
    faqs: [
      { q: "Can I shower with the tape?", a: "Yes — it's water-resistant. Just pat dry, don't rub." },
      { q: "Will it pull my skin off?", a: "No — applied and removed correctly, it's gentle on the skin." },
    ],
    relatedConditions: ["sports-injuries", "knee-joint-pain", "shoulder-frozen-shoulder"],
  },
  {
    slug: "exercise-therapy",
    name: "Exercise & Rehab Therapy",
    shortDesc: "Personalised programs that restore strength & function.",
    heroTagline: "Movement is medicine — prescribed precisely, progressed intelligently.",
    overview:
      "Every patient at Aarogya Clinic leaves with a personalised exercise programme — the foundation of lasting recovery. Our exercise prescription is precise, progressive, and adapted to your stage of healing, lifestyle and goals.",
    howItWorks: [
      "Targeted activation of inhibited muscles",
      "Progressive loading to rebuild tissue capacity",
      "Motor control retraining for movement quality",
      "Sport- or task-specific reconditioning",
    ],
    bestFor: [
      "Every condition we treat — exercise is foundational",
      "Post-surgical rehabilitation",
      "Chronic pain management",
      "Return-to-sport and performance",
    ],
    sessionLook: [
      { step: "Movement screen", desc: "Identify weak links and compensations." },
      { step: "Hands-on coaching", desc: "Learn each exercise with perfect form." },
      { step: "Home programme", desc: "A clear, video-supported plan you can do at home or the gym." },
      { step: "Progression", desc: "Reviewed and progressed every session." },
    ],
    benefits: [
      "Lasting results — not just temporary relief",
      "Builds confidence in your body",
      "Prevents recurrence",
    ],
    duration: "20–30 minutes within a session, plus daily home practice.",
    faqs: [
      { q: "What if I don't have time to exercise daily?", a: "Our programmes are often 10–15 minutes. Done consistently, that's enough to transform recovery." },
      { q: "Do I need gym equipment?", a: "No — most programmes use bodyweight, bands and household items." },
    ],
    relatedConditions: ["back-lumbar-pain", "knee-joint-pain", "post-surgical-rehab", "sports-injuries", "geriatric-arthritis-care"],
  },
];

export function getTreatmentBySlug(slug: string) {
  return TREATMENTS_DETAIL.find((t) => t.slug === slug);
}
