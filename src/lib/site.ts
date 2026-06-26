export const SITE = {
  name: "Aarogya Clinic",
  tagline: "Healing Pain. Restoring Life.",
  doctor: "Dr. Aarogya Physiotherapist",
  phone: "+91 99108 97323",
  phoneHref: "tel:+919910897323",
  whatsapp: "https://wa.me/919910897323?text=Hi!%20I%20want%20to%20book%20a%20physiotherapy%20appointment.",
  email: "care@aarogyaclinic.in",
  emailHref: "mailto:care@aarogyaclinic.in",
  address: "Aarogya Clinic, Delhi, India",
  hours: "Mon – Sat · 9:00 AM – 7:00 PM",
  socials: {
    instagram: "#",
    facebook: "#",
    youtube: "#",
    linkedin: "#",
  },
};

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/conditions", label: "Conditions" },
  { to: "/treatments", label: "Treatments" },
  { to: "/online-consultation", label: "Online Consult" },
  { to: "/home-visit", label: "Home Visit" },
  { to: "/about", label: "About" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export const CONDITIONS = [
  { name: "Back & Lumbar Pain", icon: "🦴", desc: "Disc bulge, spondylosis & chronic low back relief." },
  { name: "Neck & Cervical Pain", icon: "🧠", desc: "Cervical spondylosis, posture & nerve compression." },
  { name: "Sciatica / Slip Disc", icon: "⚡", desc: "PIVD, radiating leg pain, nerve root decompression." },
  { name: "Knee & Joint Pain", icon: "🦵", desc: "Osteoarthritis, meniscus & ligament rehab." },
  { name: "Shoulder & Frozen Shoulder", icon: "💪", desc: "Rotator cuff, impingement, mobility restoration." },
  { name: "Sports Injuries", icon: "🏃", desc: "ACL, ankle sprains, return-to-play protocols." },
  { name: "Post-Surgical Rehab", icon: "🩺", desc: "Knee replacement, fracture & ligament repair." },
  { name: "Neurological (Stroke, Parkinson's)", icon: "🧬", desc: "Stroke, paralysis & balance rehabilitation." },
  { name: "Geriatric & Arthritis Care", icon: "👴", desc: "Falls prevention, mobility & joint preservation." },
];

export const TREATMENTS = [
  { name: "Manual Therapy", desc: "Hands-on mobilisation & manipulation for fast pain relief." },
  { name: "Dry Needling", desc: "Trigger-point release for stubborn muscular knots." },
  { name: "Electrotherapy (TENS / IFT)", desc: "Modulated currents for pain control & muscle activation." },
  { name: "Ultrasound Therapy", desc: "Deep tissue healing for tendons and soft tissue injuries." },
  { name: "Kinesio Taping", desc: "Functional support during recovery & sports activity." },
  { name: "Exercise & Rehab Therapy", desc: "Personalised programs that restore strength & function." },
];
