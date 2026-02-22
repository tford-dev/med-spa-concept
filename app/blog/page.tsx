import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { PageIntro } from "@/components/sections/page-intro";
import { blogPosts } from "@/lib/data/blog";
import { BlogCard } from "@/components/ui/blog-card";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Blog & Resource Center",
  description:
    "Explore med spa education resources on Botox, fillers, microneedling, facials, laser treatments, and treatment planning.",
  path: "/blog"
});

export default function BlogIndexPage() {
  const categories = Array.from(new Set(blogPosts.map((post) => post.category)));

  return (
    <>
      <JsonLd
        data={
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" }
          ])
        }
      />

      <div className="section-shell mt-10 space-y-12">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }]} />

        <PageIntro
          eyebrow="Resource Center"
          title="Med Spa Education for Better Decision-Making"
          description="Our blog covers treatment timelines, candidacy questions, aftercare, and planning guidance so you can approach your consultation prepared."
        />

        <section className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
          <p className="text-xs uppercase tracking-[0.2em] text-teal">Categories</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((category) => (
              <span key={category} className="rounded-full border border-champagne bg-ivory px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-charcoal">
                {category}
              </span>
            ))}
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </section>
      </div>
    </>
  );
}
