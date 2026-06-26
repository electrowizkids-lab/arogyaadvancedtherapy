import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BLOG_POSTS, formatPostDate, getPostBySlug, type BlogPost } from "@/lib/blog-data";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPostBySlug(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData, params }) => {
    const p = loaderData?.post;
    const title = p ? `${p.title} | Aarogya Clinic Blog` : "Article — Aarogya Clinic";
    const desc = p?.excerpt ?? "";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: p?.title ?? title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/blog/${params.slug}` },
        ...(p
          ? [
              { property: "article:published_time", content: p.publishedAt },
              { property: "article:author", content: p.author },
              { property: "article:section", content: p.category },
            ]
          : []),
      ],
      links: [{ rel: "canonical", href: `/blog/${params.slug}` }],
      scripts: p
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BlogPosting",
                headline: p.title,
                description: p.excerpt,
                datePublished: p.publishedAt,
                author: { "@type": "Person", name: p.author },
                publisher: { "@type": "Organization", name: SITE.name },
                articleSection: p.category,
                keywords: p.tags.join(", "),
              }),
            },
          ]
        : [],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-5 py-32 text-center">
      <h1 className="font-serif text-3xl">Article not found</h1>
      <Link to="/blog" className="mt-6 inline-block text-primary underline">
        Back to all articles
      </Link>
    </div>
  ),
  component: BlogPostPage,
});

function BlogPostPage() {
  const { post } = Route.useLoaderData() as { post: BlogPost };
  const idx = BLOG_POSTS.findIndex((p) => p.slug === post.slug);
  const prev = idx > 0 ? BLOG_POSTS[idx - 1] : null;
  const next = idx < BLOG_POSTS.length - 1 ? BLOG_POSTS[idx + 1] : null;

  return (
    <article>
      <section className="relative overflow-hidden bg-gradient-to-b from-ivory to-background">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none [background-image:radial-gradient(circle_at_1px_1px,var(--color-primary)_1px,transparent_0)] [background-size:28px_28px]" />
        <div className="relative mx-auto max-w-3xl px-5 md:px-8 py-16 md:py-24">
          <div className="text-xs font-mono uppercase tracking-widest text-primary/80 mb-4">
            <Link to="/blog" className="hover:underline">Journal</Link>
            <span className="mx-2">›</span>
            {post.category}
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{post.excerpt}</p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <User className="size-4" /> {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="size-4" /> {formatPostDate(post.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4" /> {post.readMinutes} min read
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 md:px-8 py-12 md:py-16">
        <div className="aspect-[16/8] rounded-2xl bg-gradient-to-br from-primary/15 via-primary/5 to-coral/10 grid place-items-center mb-12">
          <span className="text-[10rem] leading-none">{post.heroEmoji}</span>
        </div>

        <div className="space-y-6 text-foreground/90 leading-relaxed">
          {post.content.map((block, i) => {
            switch (block.type) {
              case "h2":
                return (
                  <h2 key={i} className="font-serif text-2xl md:text-3xl text-foreground pt-6">
                    {block.text}
                  </h2>
                );
              case "h3":
                return (
                  <h3 key={i} className="font-serif text-xl text-foreground pt-2">
                    {block.text}
                  </h3>
                );
              case "p":
                return (
                  <p key={i} className="text-base md:text-lg">
                    {block.text}
                  </p>
                );
              case "ul":
                return (
                  <ul key={i} className="list-disc pl-6 space-y-2 text-base md:text-lg">
                    {block.items.map((it, j) => (
                      <li key={j}>{it}</li>
                    ))}
                  </ul>
                );
              case "ol":
                return (
                  <ol key={i} className="list-decimal pl-6 space-y-2 text-base md:text-lg">
                    {block.items.map((it, j) => (
                      <li key={j}>{it}</li>
                    ))}
                  </ol>
                );
              case "quote":
                return (
                  <blockquote
                    key={i}
                    className="border-l-4 border-primary/60 pl-5 italic text-foreground/80"
                  >
                    “{block.text}”
                    {block.cite && (
                      <div className="not-italic mt-2 text-sm text-muted-foreground">— {block.cite}</div>
                    )}
                  </blockquote>
                );
              case "callout":
                return (
                  <div
                    key={i}
                    className="rounded-2xl border border-primary/20 bg-primary/5 p-5 md:p-6"
                  >
                    <div className="font-serif text-lg text-primary">{block.title}</div>
                    <p className="mt-2 text-foreground/85">{block.text}</p>
                  </div>
                );
              default:
                return null;
            }
          })}
        </div>

        <div className="mt-12 flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <span
              key={t}
              className="text-xs font-mono uppercase tracking-widest text-muted-foreground bg-muted/60 px-3 py-1.5 rounded-full"
            >
              #{t}
            </span>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-card p-6 md:p-8 text-center">
          <h3 className="font-serif text-2xl text-foreground">
            Ready to talk to a physiotherapist?
          </h3>
          <p className="mt-2 text-muted-foreground">
            In-clinic in Delhi or online across India — get a personalised assessment.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link to="/book-appointment">
              <Button variant="coral" size="lg" className="rounded-full">
                Book appointment <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link to="/online-consultation">
              <Button variant="soft" size="lg" className="rounded-full">
                Online consult
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 md:px-8 pb-24">
        <div className="border-t border-border pt-8 grid sm:grid-cols-2 gap-4">
          {prev ? (
            <Link
              to="/blog/$slug"
              params={{ slug: prev.slug }}
              className="group rounded-xl border border-border bg-card p-5 hover:shadow-[var(--shadow-soft)] transition-shadow"
            >
              <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground inline-flex items-center gap-1.5">
                <ArrowLeft className="size-3.5" /> Previous
              </div>
              <div className="mt-2 font-serif text-foreground group-hover:text-primary transition-colors">
                {prev.title}
              </div>
            </Link>
          ) : <div />}
          {next ? (
            <Link
              to="/blog/$slug"
              params={{ slug: next.slug }}
              className="group rounded-xl border border-border bg-card p-5 hover:shadow-[var(--shadow-soft)] transition-shadow text-right"
            >
              <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground inline-flex items-center gap-1.5 justify-end w-full">
                Next <ArrowRight className="size-3.5" />
              </div>
              <div className="mt-2 font-serif text-foreground group-hover:text-primary transition-colors">
                {next.title}
              </div>
            </Link>
          ) : <div />}
        </div>
      </section>
    </article>
  );
}
