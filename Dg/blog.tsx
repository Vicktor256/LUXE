src/routes/blog.index.tsx
import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/data";
export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Journal — Insights & Guides | LuxeNest Realty" },
      {
        name: "description",
        content:
          "Market insights, buyer guides and design inspiration from Nigeria's luxury real estate experts at LuxeNest Realty.",
      },
    ],
  }),
  component: BlogPage,
});
function BlogPage() {
  const [featured, ...rest] = blogPosts;
  return (
    <div>
      <section className="bg-primary text-primary-foreground">
        <div className="container-px mx-auto max-w-7xl py-14">
          <span className="eyebrow">The journal</span>
          <h1 className="mt-2 font-display text-4xl text-primary-foreground md:text-6xl">
            Insights & Guides
          </h1>
          <p className="mt-3 max-w-xl text-primary-foreground/80">
            Expert perspectives on Nigeria's luxury property market.
          </p>
        </div>
      </section>
      <section className="container-px mx-auto max-w-7xl py-16">
        {/* Featured */}
        <Link
          to="/blog/$slug"
          params={{ slug: featured.slug }}
          className="group grid overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-card)] transition-all hover:shadow-[var(--shadow-elegant)] lg:grid-cols-2"
        >
          <div className="aspect-[16/10] overflow-hidden lg:aspect-auto">
            <img
              src={featured.image}
              alt={featured.title}
              width={1024}
              height={683}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col justify-center p-8 md:p-12">
            <span className="text-xs font-semibold uppercase tracking-wide text-gold">
              {featured.category}
            </span>
            <h2 className="mt-3 font-display text-3xl leading-tight md:text-4xl">
              {featured.title}
            </h2>
            <p className="mt-4 text-muted-foreground">{featured.excerpt}</p>
            <div className="mt-5 flex items-center gap-5 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" /> {featured.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" /> {featured.readTime}
              </span>
            </div>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold text-primary">
              Read article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
        {/* Rest */}
        <div className="mt-10 grid gap-7 md:grid-cols-2">
          {rest.map((post) => (
            <Link
              key={post.slug}
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="group overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)] transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)]"
            >
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  width={1024}
                  height={683}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold uppercase tracking-wide text-gold">
                  {post.category}
                </span>
                <h3 className="mt-2 font-display text-2xl leading-snug group-hover:text-primary">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{post.excerpt}</p>
                <div className="mt-4 flex items-center gap-5 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" /> {post.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" /> {post.readTime}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
