import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Youtube, Phone, Mail, MapPin, Clock } from "lucide-react";
import { NAV_LINKS, SITE, CONDITIONS } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-foreground text-background/85 mt-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2.5">
            <span className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-primary-glow grid place-items-center text-primary-foreground font-serif text-lg">
              अ
            </span>
            <div>
              <p className="font-serif text-xl text-background">{SITE.name}</p>
              <p className="text-[11px] uppercase tracking-[0.18em] text-background/55 font-mono">Physiotherapy · Delhi</p>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-background/65">
            Evidence-based physiotherapy care for patients across Delhi NCR — and online consultations Pan-India.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              [Instagram, SITE.socials.instagram, "Instagram"],
              [Facebook, SITE.socials.facebook, "Facebook"],
              [Youtube, SITE.socials.youtube, "YouTube"],
              [Linkedin, SITE.socials.linkedin, "LinkedIn"],
            ].map(([Icon, href, label]: any) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="h-9 w-9 grid place-items-center rounded-full border border-background/15 hover:bg-primary hover:border-primary transition-colors"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-background/55 mb-4">Explore</h4>
          <ul className="space-y-2.5 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-primary-glow transition-colors">{l.label}</Link>
              </li>
            ))}
            <li><Link to="/faq" className="hover:text-primary-glow transition-colors">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-background/55 mb-4">Conditions</h4>
          <ul className="space-y-2.5 text-sm">
            {CONDITIONS.slice(0, 6).map((c) => (
              <li key={c.name}>
                <Link to="/conditions" className="hover:text-primary-glow transition-colors">{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-background/55 mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><Phone className="size-4 text-primary-glow shrink-0 mt-0.5" /><a href={SITE.phoneHref} className="hover:text-primary-glow">{SITE.phone}</a></li>
            <li className="flex gap-3"><Mail className="size-4 text-primary-glow shrink-0 mt-0.5" /><a href={SITE.emailHref} className="hover:text-primary-glow">{SITE.email}</a></li>
            <li className="flex gap-3"><MapPin className="size-4 text-primary-glow shrink-0 mt-0.5" /><span>{SITE.address}</span></li>
            <li className="flex gap-3"><Clock className="size-4 text-primary-glow shrink-0 mt-0.5" /><span>{SITE.hours}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-background/10">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-5 flex flex-col md:flex-row gap-3 items-center justify-between text-xs text-background/55">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-primary-glow">Privacy Policy</a>
            <a href="#" className="hover:text-primary-glow">Terms</a>
            <Link to="/sitemap.xml" className="hover:text-primary-glow">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
