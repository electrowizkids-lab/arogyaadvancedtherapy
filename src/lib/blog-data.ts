export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string; // ISO date
  readMinutes: number;
  heroEmoji: string;
  tags: string[];
  // Long-form content as ordered blocks for clean typography
  content: Array<
    | { type: "p"; text: string }
    | { type: "h2"; text: string }
    | { type: "h3"; text: string }
    | { type: "ul"; items: string[] }
    | { type: "ol"; items: string[] }
    | { type: "quote"; text: string; cite?: string }
    | { type: "callout"; title: string; text: string }
  >;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "5-daily-habits-to-prevent-back-pain",
    title: "5 Daily Habits That Quietly Prevent Back Pain",
    excerpt:
      "Small, evidence-based routines that protect your spine through long workdays, commutes and household life in Delhi.",
    category: "Back Pain",
    author: "Dr. Aarogya Physiotherapist",
    publishedAt: "2026-05-18",
    readMinutes: 6,
    heroEmoji: "🦴",
    tags: ["back pain", "posture", "prevention", "office ergonomics"],
    content: [
      { type: "p", text: "Most back pain we treat at Aarogya Clinic is not caused by one dramatic injury. It builds up quietly — from hours bent over a laptop, a soft mattress, weak core muscles, and the small ways we lift, twist and sit every day. The good news: a handful of simple habits, done consistently, prevent the majority of mechanical low back pain." },
      { type: "h2", text: "1. The 30-minute movement rule" },
      { type: "p", text: "Spinal discs don't have their own blood supply — they get nutrition through movement. Sitting still for 60+ minutes starves them. Every 30 minutes, stand up, walk for 60 seconds, and do 5 slow backbends (hands on hips, gently arch). Set a recurring timer; willpower won't remember." },
      { type: "h2", text: "2. Sleep on a medium-firm mattress" },
      { type: "p", text: "Soft mattresses sag at the hips and pull the lumbar spine into flexion all night. Multiple clinical trials show medium-firm mattresses reduce low back pain compared to soft ones. If yours is older than 8 years and you wake with stiffness, that is your sign." },
      { type: "h2", text: "3. Train your core daily — but the right way" },
      { type: "p", text: "Crunches and sit-ups are some of the worst exercises for a sensitive spine. Replace them with the McGill Big 3: curl-up, side plank, and bird dog. Three sets of each, 5 days a week, takes under 10 minutes and is the most evidence-backed core routine for back health." },
      { type: "ul", items: ["Curl-up: 8 reps, 8 second holds", "Side plank: 8 holds per side, 8 seconds each", "Bird dog: 8 reps per side, slow and controlled"] },
      { type: "h2", text: "4. Lift with your hips, not your back" },
      { type: "p", text: "Whether you're picking up a child, a grocery bag or a gas cylinder — hinge at the hips, keep the load close to your body, and let your legs do the work. Never lift and twist at the same time. This single rule prevents thousands of acute disc injuries every year." },
      { type: "h2", text: "5. Walk 7,000+ steps a day" },
      { type: "p", text: "Walking is the most underrated therapy in physiotherapy. It hydrates discs, mobilises facet joints, activates the deep core, and improves circulation to the back muscles. You do not need 10,000 — 7,000 is the threshold where most musculoskeletal benefits appear." },
      { type: "callout", title: "When to see a physiotherapist", text: "If back pain lasts more than 2 weeks, radiates into your leg, or wakes you at night — don't wait. Early assessment prevents chronic issues and almost always avoids surgery." },
    ],
  },
  {
    slug: "sciatica-explained-causes-relief-recovery",
    title: "Sciatica Explained: Causes, Relief and Realistic Recovery",
    excerpt:
      "What a slip disc actually is, why it shoots pain down your leg, and how modern physiotherapy resolves 9 in 10 cases without surgery.",
    category: "Sciatica",
    author: "Dr. Aarogya Physiotherapist",
    publishedAt: "2026-05-02",
    readMinutes: 8,
    heroEmoji: "⚡",
    tags: ["sciatica", "slip disc", "PIVD", "nerve pain"],
    content: [
      { type: "p", text: "Sciatica is not a diagnosis — it is a symptom. It describes pain that travels along the sciatic nerve: from the low back, into the buttock, down the back of the thigh, sometimes into the calf and foot. The real diagnosis is usually a lumbar disc bulge (PIVD), spinal stenosis, or piriformis irritation." },
      { type: "h2", text: "What actually happens in a slip disc" },
      { type: "p", text: "Discs don't 'slip' out of place — they bulge or herniate. The soft inner core (nucleus) pushes through a tear in the tough outer ring (annulus) and presses on a nerve root. The result: sharp, electric, often one-sided leg pain, sometimes with numbness, tingling or weakness." },
      { type: "h2", text: "The good news the headlines miss" },
      { type: "p", text: "Around 90% of disc herniations resorb on their own within 6–12 months. The body reabsorbs the bulging material. Your job, with a physiotherapist, is to control pain, protect the nerve, and stay mobile while that healing happens." },
      { type: "h2", text: "What works — and what doesn't" },
      { type: "h3", text: "Works (evidence-based)" },
      { type: "ul", items: ["McKenzie directional preference exercises", "Nerve gliding / neural mobilisation", "Targeted core and glute strengthening", "Manual therapy and gentle mobilisation", "Education + graded return to activity"] },
      { type: "h3", text: "Doesn't work (or causes harm)" },
      { type: "ul", items: ["Strict bed rest beyond 2 days", "Repeated MRI scans 'to monitor'", "Aggressive spinal manipulation in acute phase", "Long-term painkillers without rehabilitation"] },
      { type: "h2", text: "When surgery is genuinely needed" },
      { type: "p", text: "Less than 10% of sciatica cases need surgery. The clear indications are: progressive weakness, loss of bladder or bowel control (cauda equina — an emergency), or pain that has not improved after 6–12 weeks of structured rehab. Every other case deserves a real trial of physiotherapy first." },
      { type: "callout", title: "Realistic timeline", text: "Most patients feel 50% better in 2–4 weeks of structured care, 80% better by 8 weeks, and fully functional by 12 weeks. Patience and consistency beat aggressive treatment every time." },
    ],
  },
  {
    slug: "frozen-shoulder-stages-and-recovery",
    title: "Frozen Shoulder: The 3 Stages and How to Move Through Them",
    excerpt:
      "Why frozen shoulder is the most misunderstood condition in orthopaedics — and a phase-by-phase plan to recover full motion.",
    category: "Shoulder",
    author: "Dr. Aarogya Physiotherapist",
    publishedAt: "2026-04-20",
    readMinutes: 7,
    heroEmoji: "💪",
    tags: ["frozen shoulder", "adhesive capsulitis", "shoulder pain"],
    content: [
      { type: "p", text: "Frozen shoulder (adhesive capsulitis) affects roughly 2–5% of adults, and is twice as common in women and in people with diabetes or thyroid disorders. It is also one of the most over-treated conditions — patients are often pushed too hard in the wrong phase and end up worse." },
      { type: "h2", text: "Stage 1 — Freezing (6 weeks to 9 months)" },
      { type: "p", text: "Deep, aching shoulder pain, especially at night. Movement starts to feel restricted. This is the inflammatory phase — aggressive stretching here makes pain worse and often lengthens the total recovery. The job in stage 1 is pain control, gentle pendular movement, and protecting sleep." },
      { type: "h2", text: "Stage 2 — Frozen (4 to 12 months)" },
      { type: "p", text: "Pain reduces, but stiffness becomes the main problem. Reaching back, behind the body, or overhead becomes very limited. This is when structured manual therapy, joint mobilisation, and progressive stretching genuinely help. Daily consistency matters more than intensity." },
      { type: "h2", text: "Stage 3 — Thawing (6 to 24 months)" },
      { type: "p", text: "Motion gradually returns. With the right program, most patients regain 90%+ of function. Strengthening of the rotator cuff and scapular muscles in this phase prevents recurrence and restores confidence in the joint." },
      { type: "callout", title: "Common myth", text: "'Just push through the pain.' Frozen shoulder does not respond to force. It responds to phase-appropriate care — gentle when inflamed, firm when stiff, strong when thawing." },
      { type: "h2", text: "How we treat it at Aarogya Clinic" },
      { type: "ul", items: ["Phase-specific manual therapy and capsular mobilisation", "Ultrasound and electrotherapy in the acute phase", "Home stretching program — 5 minutes, 3 times a day", "Diabetic patients: closer blood sugar coordination, slower progressions", "Rotator cuff strengthening in stage 3"] },
    ],
  },
  {
    slug: "knee-pain-after-50-osteoarthritis-without-surgery",
    title: "Knee Pain After 50: Managing Osteoarthritis Without Surgery",
    excerpt:
      "An honest guide for Indian adults — what knee OA really is, what slows it down, and when (and why) to consider replacement.",
    category: "Knee & Joint",
    author: "Dr. Aarogya Physiotherapist",
    publishedAt: "2026-04-04",
    readMinutes: 9,
    heroEmoji: "🦵",
    tags: ["knee pain", "osteoarthritis", "OA", "geriatric"],
    content: [
      { type: "p", text: "Knee osteoarthritis is the leading cause of mobility loss in Indians over 50. By 65, more than 40% of women in urban India have radiographic knee OA. But X-ray findings and pain don't match up well — many people with severe-looking knees walk pain-free, and many with mild changes have significant pain. The point: imaging is not destiny." },
      { type: "h2", text: "What knee OA actually is" },
      { type: "p", text: "The cartilage cushion inside the knee thins gradually with age and load. The joint becomes less smooth, and inflammation in the joint lining adds pain and stiffness. It is normal wear, not damage from one event — and it responds extremely well to the right kind of loading." },
      { type: "h2", text: "The three things that genuinely change OA outcomes" },
      { type: "ol", items: [
        "Body weight reduction: every 1 kg lost reduces knee load by 4 kg with every step.",
        "Quadriceps strengthening: strong thigh muscles offload the joint and reduce pain more than most painkillers.",
        "Daily walking: low-impact loading actually nourishes cartilage. Stillness, not movement, accelerates OA.",
      ] },
      { type: "h2", text: "What rarely helps long-term" },
      { type: "ul", items: ["Repeated knee X-rays / MRIs", "Long-term NSAIDs without rehab", "Knee braces worn all day", "Avoiding stairs and walking 'to protect the knee'"] },
      { type: "h2", text: "When knee replacement is the right call" },
      { type: "p", text: "Total knee replacement is one of the most successful surgeries in modern medicine — but it is for the right person at the right time. The honest indications: severe pain that limits sleep and daily life, failure of a real 3–6 month rehab trial, and significant loss of independence. We help patients make this decision without pressure, either way." },
      { type: "callout", title: "Cultural note", text: "Squatting, sitting cross-legged, and floor toilets put very high loads through OA knees. Small adaptations — a small stool, a raised toilet seat, a chair for prayer — can dramatically reduce pain without giving up your routine." },
    ],
  },
  {
    slug: "online-physiotherapy-does-it-actually-work",
    title: "Online Physiotherapy: Does It Actually Work?",
    excerpt:
      "An honest answer from a clinician — what online physio is great at, where it falls short, and how to get the most out of a video consult.",
    category: "Online Consult",
    author: "Dr. Aarogya Physiotherapist",
    publishedAt: "2026-03-22",
    readMinutes: 6,
    heroEmoji: "💻",
    tags: ["telerehab", "online consultation", "video physio"],
    content: [
      { type: "p", text: "Online physiotherapy (telerehab) used to be a fringe option. The pandemic forced it into the mainstream, and the research that followed was clear: for many conditions, video-based physiotherapy produces outcomes comparable to in-clinic care. But it is not magic, and it is not right for everything." },
      { type: "h2", text: "Where online physio works very well" },
      { type: "ul", items: [
        "Chronic low back, neck and postural pain",
        "Knee OA and hip stiffness — exercise-led conditions",
        "Post-surgical home programs after the early phase",
        "Pregnancy and postnatal rehab",
        "Ergonomic assessments for work-from-home professionals",
        "Follow-ups, progressions and accountability",
      ] },
      { type: "h2", text: "Where it has real limits" },
      { type: "ul", items: [
        "Acute injuries needing hands-on assessment",
        "Complex neurological cases (stroke, Parkinson's) without a local caregiver",
        "Conditions where manual therapy is genuinely needed",
        "Patients without a quiet space or reliable internet",
      ] },
      { type: "h2", text: "How to make a video consult feel like a real session" },
      { type: "ol", items: [
        "Set your phone or laptop 2 metres away — your physiotherapist needs to see your full body.",
        "Wear fitted clothing (shorts, vest or fitted t-shirt) so movement is visible.",
        "Have a yoga mat, a chair, and a wall available.",
        "Keep a pen and paper for the home program — written notes beat memory.",
        "Be honest about what you've tried and what hasn't worked.",
      ] },
      { type: "callout", title: "Our hybrid approach", text: "Many patients across India start with one in-person assessment in Delhi, then continue with online follow-ups. Others are fully online from day one. We help you choose based on your condition — not what's convenient for the clinic." },
    ],
  },
  {
    slug: "desk-job-neck-pain-fix-in-10-minutes-a-day",
    title: "Desk Job Neck Pain: The 10-Minute Daily Fix",
    excerpt:
      "A clinician-designed 10-minute routine for IT, finance and creative professionals living with daily neck and upper-back tension.",
    category: "Neck & Cervical",
    author: "Dr. Aarogya Physiotherapist",
    publishedAt: "2026-03-08",
    readMinutes: 5,
    heroEmoji: "🧠",
    tags: ["neck pain", "tech neck", "cervical", "posture", "WFH"],
    content: [
      { type: "p", text: "If you spend 6+ hours a day at a screen, your neck is under load it was never designed for. The average head weighs 5 kg. Tilted forward 45 degrees — the typical 'tech neck' position — that load on the cervical spine increases to over 22 kg. No wonder it hurts." },
      { type: "h2", text: "The 10-minute routine" },
      { type: "h3", text: "Mobility (3 minutes)" },
      { type: "ul", items: [
        "Chin tucks: 10 reps, slow",
        "Neck rotations: 5 each side",
        "Upper trapezius stretch: 30 seconds each side",
        "Levator scapulae stretch: 30 seconds each side",
      ] },
      { type: "h3", text: "Strengthening (4 minutes)" },
      { type: "ul", items: [
        "Wall angels: 10 reps, slow and controlled",
        "Scapular squeezes: 15 reps, 5 second holds",
        "Prone Y-T-W: 8 reps of each",
        "Deep neck flexor activation (chin nods lying down): 10 reps, 5 second holds",
      ] },
      { type: "h3", text: "Ergonomic reset (3 minutes)" },
      { type: "ul", items: [
        "Raise your monitor so the top of the screen is at eye level",
        "Pull the chair in so your forearms rest on the desk",
        "Feet flat on the floor, knees at 90 degrees",
        "Stand and move every 30 minutes — this is non-negotiable",
      ] },
      { type: "h2", text: "Why this works" },
      { type: "p", text: "The routine targets the three drivers of desk-job neck pain: tight upper traps and levator scapulae, weak deep neck flexors and lower traps, and prolonged static posture. Do it daily for 4 weeks and most people report a 60–80% reduction in symptoms." },
      { type: "callout", title: "When to get help", text: "If pain radiates into the arm, you feel numbness or tingling in the fingers, or headaches are increasing in frequency — these are signs of nerve involvement. Book an assessment; don't keep stretching through it." },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function formatPostDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
