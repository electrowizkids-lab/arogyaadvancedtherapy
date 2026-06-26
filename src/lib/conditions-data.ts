export type ConditionDetail = {
  slug: string;
  name: string;
  icon: string;
  shortDesc: string;
  heroTagline: string;
  overview: string;
  symptoms: string[];
  causes: string[];
  diagnosis: string[];
  treatmentApproach: { title: string; desc: string }[];
  recoveryTimeline: { phase: string; duration: string; goals: string }[];
  selfCare: string[];
  faqs: { q: string; a: string }[];
  relatedTreatments: string[]; // treatment slugs
};

export const CONDITIONS_DETAIL: ConditionDetail[] = [
  {
    slug: "back-lumbar-pain",
    name: "Back & Lumbar Pain",
    icon: "🦴",
    shortDesc: "Disc bulge, spondylosis & chronic low back relief.",
    heroTagline: "Get back to standing tall — without surgery, without painkillers.",
    overview:
      "Low back pain affects nearly 80% of adults at some point in life. At Aarogya Clinic, we treat the root cause — whether it's a disc bulge, lumbar spondylosis, muscular imbalance, or postural strain — using evidence-based manual therapy, targeted exercise, and modern modalities. Most patients feel measurable relief within 3–5 sessions.",
    symptoms: [
      "Dull, persistent ache in the lower back",
      "Sharp pain when bending, lifting, or sitting long hours",
      "Stiffness on waking that eases with movement",
      "Pain radiating into the hips, buttocks or thighs",
      "Muscle spasms or 'catching' sensation",
    ],
    causes: [
      "Lumbar disc bulge or herniation (PIVD)",
      "Lumbar spondylosis (age-related wear)",
      "Poor posture from desk work or driving",
      "Weak core and gluteal muscles",
      "Sudden lifting injury or repetitive strain",
    ],
    diagnosis: [
      "Detailed history & pain mapping",
      "Range-of-motion and neurological assessment",
      "SLR, Slump and segmental mobility tests",
      "Review of MRI / X-ray reports if available",
      "Functional movement screening",
    ],
    treatmentApproach: [
      { title: "Phase 1 — Pain Relief", desc: "Manual therapy, IFT, dry needling and gentle mobilisation to calm acute pain within the first 1–2 weeks." },
      { title: "Phase 2 — Mobility & Activation", desc: "Restore spinal segmental mobility and re-activate dormant core and gluteal muscles." },
      { title: "Phase 3 — Strength & Return", desc: "Progressive loading, posture re-education, and ergonomic coaching so pain doesn't return." },
    ],
    recoveryTimeline: [
      { phase: "Week 1–2", duration: "Acute relief", goals: "Reduce pain by 50–70%, restore sleep and basic mobility." },
      { phase: "Week 3–6", duration: "Functional restoration", goals: "Return to work, driving and light exercise pain-free." },
      { phase: "Week 6–12", duration: "Strength & prevention", goals: "Rebuild core/glute strength, prevent recurrence." },
    ],
    selfCare: [
      "Avoid prolonged sitting — stand and walk every 30 minutes",
      "Sleep on a medium-firm mattress with a pillow under your knees",
      "Apply heat for chronic stiffness, ice for acute flare-ups",
      "Practise diaphragmatic breathing daily",
      "Never lift with a rounded back — hinge at the hips",
    ],
    faqs: [
      { q: "Do I need surgery for a disc bulge?", a: "Over 90% of disc bulges respond to focused physiotherapy. Surgery is reserved for cases with severe neurological deficit. We'll guide you honestly based on your findings." },
      { q: "How many sessions will I need?", a: "Most patients see meaningful relief in 3–5 sessions and complete recovery in 8–12 sessions, depending on chronicity." },
      { q: "Can I exercise with back pain?", a: "Yes — the right movement is medicine. We'll prescribe a precise programme suited to your stage of recovery." },
    ],
    relatedTreatments: ["manual-therapy", "dry-needling", "electrotherapy", "exercise-therapy"],
  },
  {
    slug: "neck-cervical-pain",
    name: "Neck & Cervical Pain",
    icon: "🧠",
    shortDesc: "Cervical spondylosis, posture & nerve compression.",
    heroTagline: "Release the tension — restore the freedom to move your head without pain.",
    overview:
      "Modern lifestyle — phones, laptops, long commutes — is making neck pain epidemic. We treat cervical spondylosis, disc issues, postural strain and nerve compression with a precise combination of manual therapy, postural retraining and targeted strengthening.",
    symptoms: [
      "Stiff, achy neck especially in the morning",
      "Headaches starting at the base of the skull",
      "Pain or tingling into the shoulder, arm or fingers",
      "Reduced ability to turn your head",
      "Grinding or clicking sensations",
    ],
    causes: [
      "Cervical spondylosis (degenerative changes)",
      "Forward-head posture from screens",
      "Cervical disc bulge or nerve root compression",
      "Stress-related upper trapezius tension",
      "Whiplash or accident-related strain",
    ],
    diagnosis: [
      "Cervical range of motion & posture analysis",
      "Spurling's, distraction & ULTT neural tests",
      "Strength and endurance of deep neck flexors",
      "Imaging correlation (if MRI/X-ray available)",
    ],
    treatmentApproach: [
      { title: "Phase 1 — Decompress", desc: "Manual traction, mobilisation and electrotherapy to unload nerves and relieve pain." },
      { title: "Phase 2 — Re-pattern", desc: "Postural correction, deep neck flexor activation and ergonomic coaching." },
      { title: "Phase 3 — Strengthen", desc: "Build endurance in the cervico-scapular muscles for long-term resilience." },
    ],
    recoveryTimeline: [
      { phase: "Week 1–2", duration: "Symptom control", goals: "Reduce pain, headaches and radiating symptoms." },
      { phase: "Week 3–5", duration: "Movement restoration", goals: "Restore full neck rotation and screen tolerance." },
      { phase: "Week 5–8", duration: "Strength & habit", goals: "Lock in new posture habits and prevent recurrence." },
    ],
    selfCare: [
      "Raise your laptop to eye level — use a stand",
      "Take a 30-second neck reset every hour",
      "Sleep with a single contoured pillow",
      "Avoid sleeping on your stomach",
    ],
    faqs: [
      { q: "Is cervical spondylosis curable?", a: "The structural changes don't reverse, but pain and stiffness absolutely can — and stay away with the right habits." },
      { q: "Why do I get headaches with neck pain?", a: "Tight upper-cervical muscles refer pain to the head. Releasing them often resolves chronic tension headaches." },
    ],
    relatedTreatments: ["manual-therapy", "dry-needling", "electrotherapy", "exercise-therapy"],
  },
  {
    slug: "sciatica-slip-disc",
    name: "Sciatica / Slip Disc",
    icon: "⚡",
    shortDesc: "PIVD, radiating leg pain, nerve root decompression.",
    heroTagline: "Calm the nerve. Reclaim the leg. Without surgery in most cases.",
    overview:
      "Sciatica and slip disc (PIVD) cause sharp, radiating pain down the leg that disrupts work and sleep. Our protocol combines nerve decompression, McKenzie-based exercises, and targeted strengthening to settle the irritated nerve and prevent recurrence — surgery is rarely needed.",
    symptoms: [
      "Sharp, shooting pain from low back into the leg",
      "Tingling, numbness or burning in the calf or foot",
      "Weakness in the leg or foot drop",
      "Pain worsened by sitting, coughing or sneezing",
    ],
    causes: [
      "L4–L5 or L5–S1 disc herniation",
      "Piriformis syndrome",
      "Spinal stenosis",
      "Sustained poor sitting posture",
    ],
    diagnosis: [
      "Straight Leg Raise & Slump test",
      "Neurological screen — reflexes, sensation, strength",
      "Centralisation testing (McKenzie)",
      "MRI correlation if available",
    ],
    treatmentApproach: [
      { title: "Phase 1 — Decompress the nerve", desc: "Positional traction, IFT, nerve glides to reduce radiating pain." },
      { title: "Phase 2 — Centralise & stabilise", desc: "McKenzie extension protocol with core activation." },
      { title: "Phase 3 — Reload & return", desc: "Progressive strengthening and return to full activity." },
    ],
    recoveryTimeline: [
      { phase: "Week 1–3", duration: "Calm the nerve", goals: "Reduce leg pain, eliminate night pain." },
      { phase: "Week 3–8", duration: "Restore function", goals: "Walk, sit and drive without symptoms." },
      { phase: "Week 8–12", duration: "Build resilience", goals: "Return to sports, lifting, full life." },
    ],
    selfCare: [
      "Avoid prolonged sitting and forward bending",
      "Sleep on your side with a pillow between knees",
      "Practise prone press-ups as prescribed",
      "Walk daily — motion is lotion for discs",
    ],
    faqs: [
      { q: "Is surgery the only option for a slip disc?", a: "No. Studies show 85–90% of disc herniations resolve with conservative physiotherapy within 6–12 weeks." },
      { q: "How fast will my leg pain reduce?", a: "Most patients notice the pain 'centralising' (moving from leg to back) within 1–2 weeks — a strong sign of recovery." },
    ],
    relatedTreatments: ["manual-therapy", "electrotherapy", "exercise-therapy", "ultrasound-laser"],
  },
  {
    slug: "knee-joint-pain",
    name: "Knee & Joint Pain",
    icon: "🦵",
    shortDesc: "Osteoarthritis, meniscus & ligament rehab.",
    heroTagline: "Walk, climb, run — pain-free, on your own knees.",
    overview:
      "Whether it's age-related osteoarthritis, a meniscus tear, or post-injury stiffness, knee pain doesn't have to mean surgery. Our knee-specific protocols combine joint mobilisation, quadriceps strengthening, and modern modalities to delay or avoid replacement.",
    symptoms: [
      "Pain climbing stairs or standing from a chair",
      "Stiffness after sitting or first thing in the morning",
      "Swelling and warmth around the knee",
      "Grinding, clicking or 'giving way'",
    ],
    causes: [
      "Osteoarthritis",
      "Meniscus tear",
      "Ligament sprain (MCL, ACL)",
      "Patellofemoral pain syndrome",
      "Weak quadriceps and hip muscles",
    ],
    diagnosis: [
      "Functional movement assessment",
      "Knee ligament & meniscus special tests",
      "Quadriceps strength testing",
      "Gait analysis",
    ],
    treatmentApproach: [
      { title: "Phase 1 — Reduce swelling & pain", desc: "Ultrasound, IFT, gentle mobilisation, taping." },
      { title: "Phase 2 — Restore mobility", desc: "Joint mobilisation and full range of motion exercises." },
      { title: "Phase 3 — Strengthen", desc: "Progressive quad, glute and balance training." },
    ],
    recoveryTimeline: [
      { phase: "Week 1–2", duration: "Calm inflammation", goals: "Reduce swelling and pain at rest." },
      { phase: "Week 3–6", duration: "Mobility & strength", goals: "Walk and climb stairs pain-free." },
      { phase: "Week 6–12", duration: "Return to sport/life", goals: "Run, squat, return to full activity." },
    ],
    selfCare: [
      "Maintain healthy weight — every kg lost = 4 kg off the knee",
      "Do daily quad sets and straight-leg raises",
      "Avoid deep squats in early phase",
      "Wear supportive footwear",
    ],
    faqs: [
      { q: "Do I really need a knee replacement?", a: "Many patients told they need replacement avoid it for years — sometimes permanently — with focused physiotherapy." },
      { q: "Can physio cure osteoarthritis?", a: "It can't reverse cartilage loss but it can eliminate pain and restore function — which is what matters most." },
    ],
    relatedTreatments: ["ultrasound-laser", "electrotherapy", "kinesio-taping", "exercise-therapy"],
  },
  {
    slug: "shoulder-frozen-shoulder",
    name: "Shoulder & Frozen Shoulder",
    icon: "💪",
    shortDesc: "Rotator cuff, impingement, mobility restoration.",
    heroTagline: "Reach overhead, behind your back, into your life — again.",
    overview:
      "Frozen shoulder (adhesive capsulitis), rotator cuff injuries and impingement steal simple joys — combing hair, fastening a bra, reaching for a glass. We restore shoulder mobility and strength through a staged, science-backed protocol that typically halves the natural recovery time.",
    symptoms: [
      "Sharp pain reaching overhead or behind the back",
      "Night pain — can't lie on the affected side",
      "Progressive stiffness in all directions",
      "Weakness when lifting objects",
    ],
    causes: [
      "Adhesive capsulitis (frozen shoulder)",
      "Rotator cuff tendinopathy or tear",
      "Subacromial impingement",
      "Post-surgical stiffness",
      "Diabetes-related shoulder",
    ],
    diagnosis: [
      "Active vs passive ROM comparison",
      "Hawkins-Kennedy, Empty Can, drop-arm tests",
      "Scapular dyskinesis screen",
      "Imaging correlation when needed",
    ],
    treatmentApproach: [
      { title: "Phase 1 — Pain & inflammation", desc: "Modalities, gentle mobilisation, sleep positioning." },
      { title: "Phase 2 — Mobility", desc: "Capsular stretching, joint mobilisation, manual therapy." },
      { title: "Phase 3 — Strength & control", desc: "Rotator cuff and scapular strengthening." },
    ],
    recoveryTimeline: [
      { phase: "Week 1–4", duration: "Pain phase", goals: "Reduce night pain and rest discomfort." },
      { phase: "Week 4–12", duration: "Thawing phase", goals: "Restore overhead and behind-back reach." },
      { phase: "Week 12–24", duration: "Strength phase", goals: "Full strength and return to all activities." },
    ],
    selfCare: [
      "Sleep with a pillow supporting the arm",
      "Do pendulum and wall-walk exercises daily",
      "Avoid steroid injections without trial of physio",
      "Control blood sugar if diabetic",
    ],
    faqs: [
      { q: "How long does frozen shoulder take to recover?", a: "Naturally 18–30 months — with structured physiotherapy, most patients recover in 4–8 months." },
      { q: "Should I get a steroid injection?", a: "Sometimes useful in the painful phase, but never a substitute for movement therapy." },
    ],
    relatedTreatments: ["manual-therapy", "dry-needling", "ultrasound-laser", "exercise-therapy"],
  },
  {
    slug: "sports-injuries",
    name: "Sports Injuries",
    icon: "🏃",
    shortDesc: "ACL, ankle sprains, return-to-play protocols.",
    heroTagline: "Back to your sport — stronger, smarter, faster than before.",
    overview:
      "From weekend warriors to competitive athletes, our sports rehab combines injury management, sport-specific reconditioning and return-to-play testing so you don't just heal — you come back better.",
    symptoms: [
      "Acute pain, swelling or bruising after activity",
      "Joint instability or 'giving way'",
      "Reduced performance or fear of re-injury",
      "Persistent stiffness limiting your sport",
    ],
    causes: [
      "Ligament sprains (ACL, MCL, ATFL)",
      "Muscle tears (hamstring, calf, quad)",
      "Tendinopathies (Achilles, patellar)",
      "Overuse injuries",
    ],
    diagnosis: [
      "Sport-specific functional testing",
      "Ligament integrity testing",
      "Strength asymmetry assessment",
      "Movement screening (FMS / Y-Balance)",
    ],
    treatmentApproach: [
      { title: "Phase 1 — Acute care", desc: "PRICE protocol, taping, modalities." },
      { title: "Phase 2 — Reconditioning", desc: "Strength, proprioception, sport-specific drills." },
      { title: "Phase 3 — Return to play", desc: "Plyometrics, agility, return-to-play testing." },
    ],
    recoveryTimeline: [
      { phase: "Week 1–2", duration: "Acute", goals: "Reduce swelling, protect tissue." },
      { phase: "Week 2–8", duration: "Rebuild", goals: "Restore strength and movement." },
      { phase: "Week 8+", duration: "Return", goals: "Sport-specific performance and confidence." },
    ],
    selfCare: [
      "Don't return to sport based on pain alone — pass testing",
      "Maintain consistent strength training",
      "Warm up dynamically, cool down properly",
    ],
    faqs: [
      { q: "Can I avoid ACL surgery?", a: "Some partial tears and lifestyle-specific cases can be managed conservatively. We'll guide you with surgeon collaboration." },
      { q: "When can I return to my sport?", a: "When you pass objective strength, balance and sport-specific tests — not just when pain stops." },
    ],
    relatedTreatments: ["manual-therapy", "kinesio-taping", "dry-needling", "exercise-therapy"],
  },
  {
    slug: "post-surgical-rehab",
    name: "Post-Surgical Rehabilitation",
    icon: "🩺",
    shortDesc: "Knee replacement, fracture & ligament repair.",
    heroTagline: "Surgery is step one. Rehab is what makes it succeed.",
    overview:
      "The outcome of any orthopaedic surgery depends as much on rehabilitation as on the surgeon. We work in close collaboration with your surgeon to deliver a structured, protocol-driven recovery — for knee/hip replacements, ACL reconstruction, fracture fixation and more.",
    symptoms: [
      "Post-op stiffness and weakness",
      "Difficulty walking or weight-bearing",
      "Swelling around the operated joint",
      "Anxiety about movement",
    ],
    causes: [
      "Total knee replacement (TKR)",
      "Total hip replacement (THR)",
      "ACL reconstruction",
      "Rotator cuff repair",
      "Fracture fixation",
    ],
    diagnosis: [
      "Surgeon's protocol review",
      "Wound, swelling & ROM assessment",
      "Strength baseline",
      "Gait & functional milestones",
    ],
    treatmentApproach: [
      { title: "Phase 1 — Protect", desc: "Pain & swelling control, gentle ROM, walking aid training." },
      { title: "Phase 2 — Restore", desc: "Progressive ROM, strength and weight-bearing." },
      { title: "Phase 3 — Reintegrate", desc: "Return to stairs, driving, work and recreation." },
    ],
    recoveryTimeline: [
      { phase: "Week 0–2", duration: "Protection", goals: "Wound healing, swelling control, basic mobility." },
      { phase: "Week 2–8", duration: "Restoration", goals: "Independent walking, full ROM goals met." },
      { phase: "Week 8–24", duration: "Reintegration", goals: "Return to full life and chosen activities." },
    ],
    selfCare: [
      "Do prescribed exercises 3× daily — consistency wins",
      "Ice and elevate after sessions",
      "Track milestones — celebrate progress",
      "Never skip follow-up appointments",
    ],
    faqs: [
      { q: "How soon after surgery should I start physio?", a: "Often within 24–48 hours. Early supervised movement dramatically improves outcomes." },
      { q: "How long is full recovery?", a: "Most major joint surgeries take 3–6 months for full recovery; we'll set milestones together." },
    ],
    relatedTreatments: ["manual-therapy", "electrotherapy", "ultrasound-laser", "exercise-therapy"],
  },
  {
    slug: "neurological-rehab",
    name: "Neurological (Stroke, Parkinson's)",
    icon: "🧬",
    shortDesc: "Stroke, paralysis & balance rehabilitation.",
    heroTagline: "Rewire. Retrain. Reclaim the life you love.",
    overview:
      "The brain is plastic at every age. Whether recovering from a stroke, living with Parkinson's, or managing balance issues, structured neuro-physiotherapy can restore meaningful function — even years after the event.",
    symptoms: [
      "Weakness or paralysis on one side",
      "Difficulty walking, balance issues, falls",
      "Tremor, stiffness or slow movement",
      "Difficulty with daily tasks (dressing, eating)",
    ],
    causes: [
      "Stroke (ischaemic or haemorrhagic)",
      "Parkinson's disease",
      "Multiple sclerosis",
      "Traumatic brain injury",
      "Spinal cord injury",
    ],
    diagnosis: [
      "Berg Balance Scale & Tinetti POMA",
      "Functional Independence Measure (FIM)",
      "Gait analysis",
      "Cognitive-motor screening",
    ],
    treatmentApproach: [
      { title: "Task-specific training", desc: "Real-world tasks repeated with feedback to drive neuroplasticity." },
      { title: "Balance & gait", desc: "Progressive balance and walking re-education." },
      { title: "Strength & endurance", desc: "Combat disuse weakness with safe, graded loading." },
    ],
    recoveryTimeline: [
      { phase: "First 3 months", duration: "Critical window", goals: "Maximise early neuroplastic recovery." },
      { phase: "3–12 months", duration: "Skill rebuilding", goals: "Return to daily activities with independence." },
      { phase: "Beyond 1 year", duration: "Maintenance", goals: "Preserve gains, prevent decline." },
    ],
    selfCare: [
      "Practise prescribed home exercises daily",
      "Stay socially and cognitively active",
      "Use assistive devices without shame — they enable independence",
      "Caregiver training is part of the plan",
    ],
    faqs: [
      { q: "Is recovery possible after 6 months?", a: "Yes. Neuroplasticity continues for years. Many patients make meaningful gains long after the 'golden window'." },
      { q: "Do you visit at home for neuro patients?", a: "Yes — our home-visit service is ideal for stroke and Parkinson's patients in Delhi NCR." },
    ],
    relatedTreatments: ["exercise-therapy", "electrotherapy", "manual-therapy"],
  },
  {
    slug: "geriatric-arthritis-care",
    name: "Geriatric & Arthritis Care",
    icon: "👴",
    shortDesc: "Falls prevention, mobility & joint preservation.",
    heroTagline: "Age strong. Move freely. Live independently.",
    overview:
      "Ageing well isn't accidental — it's the result of consistent movement, balance and strength work. Our geriatric programmes focus on falls prevention, arthritis management, and preserving the independence our elders deserve.",
    symptoms: [
      "Fear of falling or recent falls",
      "Joint stiffness and pain (knee, hip, hand)",
      "Reduced walking distance or stamina",
      "Difficulty with stairs and sit-to-stand",
    ],
    causes: [
      "Osteoarthritis",
      "Sarcopenia (age-related muscle loss)",
      "Balance and proprioception decline",
      "Post-hospitalisation deconditioning",
    ],
    diagnosis: [
      "Timed Up and Go test",
      "30-second sit-to-stand",
      "Berg Balance Scale",
      "Home safety review (for home visits)",
    ],
    treatmentApproach: [
      { title: "Pain management", desc: "Gentle modalities and manual therapy for arthritic joints." },
      { title: "Balance & falls prevention", desc: "Evidence-based balance training (Otago, Tai Chi)." },
      { title: "Strength preservation", desc: "Safe progressive resistance to combat sarcopenia." },
    ],
    recoveryTimeline: [
      { phase: "Weeks 1–4", duration: "Foundation", goals: "Reduce pain, build confidence." },
      { phase: "Months 2–3", duration: "Progression", goals: "Improve balance, walking distance, strength." },
      { phase: "Ongoing", duration: "Maintenance", goals: "Stay strong and independent year on year." },
    ],
    selfCare: [
      "Walk daily — even 10 minutes counts",
      "Strength train twice a week, safely",
      "Remove home hazards (loose rugs, poor lighting)",
      "Stay hydrated and protein-adequate",
    ],
    faqs: [
      { q: "Is it safe to exercise with arthritis?", a: "Not only safe — essential. The right exercise reduces pain and slows progression." },
      { q: "Do you provide home visits for seniors?", a: "Yes. We come to you, set up a safe space, and train family caregivers too." },
    ],
    relatedTreatments: ["manual-therapy", "ultrasound-laser", "exercise-therapy"],
  },
];

export function getConditionBySlug(slug: string) {
  return CONDITIONS_DETAIL.find((c) => c.slug === slug);
}
