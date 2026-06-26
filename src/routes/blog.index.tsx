import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { BLOG_POSTS, formatPostDate } from "@/lib/blog-data";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Physiotherapy Blog — Pain, Recovery & Movement | Aarogya Clinic" },
      {
        name: "description",
        content:
          "Evidence-based articles on back pain, sciatica, knee OA, frozen shoulder, posture and recovery — written by Dr. Aarogya Physiotherapist.",
      },
      { property: "og:title", content: "Physiotherapy Blog | Aarogya Clinic" },
      {
        property: "og:description",
        content:
          "Clinician-written, evidence-based guides for patients across India.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Aarogya Clinic Physiotherapy Blog",
          blogPost: BLOG_POSTS.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            datePublished: p.publishedAt,
            author: { "@type": "Person", name: p.author },
            url: `/blog/${p.slug}`,
          })),
        }),
      },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Notes on Pain, Movement & Recovery"
        subtitle="Clinician-written, evidence-based guides — written for patients, not for other doctors."
      />

      <section className="mx-auto max-w-6xl px-5 md:px-8 pb-10">
        <Link
          to="/blog/$slug"
          params={{ slug: featured.slug }}
          className="group block rounded-3xl border border-border bg-card overflow-hidden shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-lift)] transition-shadow"
        >
          <div className="grid md:grid-cols-2">
            <div className="relative aspect-[16/10] md:aspect-auto bg-gradient-to-br from-primary/15 via-primary/5 to-coral/10 grid place-items-center">
              <span className="text-[8rem] md:text-[10rem] leading-none">{featured.heroEmoji}</span>
              <span className="absolute top-5 left-5 text-[11px] font-mono uppercase tracking-widest text-primary bg-background/80 backdrop-blur px-3 py-1.5 rounded-full">
                Featured
              </span>
            </div>
            <div className="p-7 md:p-10 flex flex-col justify-center">
              <div className="text-xs font-mono uppercase tracking-widest text-primary/80 mb-3">
                {featured.category}
              </div>
              <h2 className="font-serif text-2xl md:text-3xl text-foreground leading-tight group-hover:text-primary transition-colors">
                {featured.title}
              </h2>
              <p className="mt-3 text-muted-foreground">{featured.excerpt}</p>
              <div className="mt-5 flex items-center gap-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="size-3.5" /> {formatPostDate(featured.publishedAt)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-3.5" /> {featured.readMinutes} min read
                </span>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-primary font-medium text-sm">
                Read article <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
        </Link>
      </section>

      <section className="mx-auto max-w-6xl px-5 md:px-8 pb-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((p) => (
            <Link
              key={p.slug}
              to="/blog/$slug"
              params={{ slug: p.slug }}
              className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-lift)] hover:-translate-y-0.5 transition-all"
            >
              <div className="relative aspect-[16/10] bg-gradient-to-br from-primary/10 via-primary/5 to-coral/10 grid place-items-center">
                <span className="text-7xl leading-none">{p.heroEmoji}</span>
                <span className="absolute top-4 left-4 text-[10px] font-mono uppercase tracking-widest text-primary bg-background/80 backdrop-blur px-2.5 py-1 rounded-full">
                  {p.category}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-serif text-lg text-foreground leading-snug group-hover:text-primary transition-colors">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{p.excerpt}</p>
                <div className="mt-4 pt-4 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="size-3.5" />
                    {formatPostDate(p.publishedAt)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="size-3.5" /> {p.readMinutes} min
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
