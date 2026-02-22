import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { blogPosts, getPostBySlug } from "@/lib/data/blog";
import { getServiceBySlug } from "@/lib/data/services";
import { getConcernBySlug } from "@/lib/data/concerns";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { BookButton } from "@/components/ui/book-button";
import { JsonLd } from "@/components/seo/json-ld";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return buildMetadata({
      title: "Article Not Found",
      description: "The requested article could not be found.",
      path: "/blog"
    });
  }

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.heroImage,
    keywords: [post.title, post.category, "med spa education", "Hampton Roads aesthetics"]
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedServices = post.relatedServiceSlugs
    .map((serviceSlug) => getServiceBySlug(serviceSlug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));

  const relatedConcerns = post.relatedConcernSlugs
    .map((concernSlug) => getConcernBySlug(concernSlug))
    .filter((concern): concern is NonNullable<typeof concern> => Boolean(concern));

  return (
    <>
      <JsonLd data={articleSchema(post)} />
      <JsonLd data={faqSchema(post.faq)} />
      <JsonLd
        data={
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` }
          ])
        }
      />

      <article className="section-shell mt-10 space-y-10">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: post.title, href: `/blog/${post.slug}` }
          ]}
        />

        <header className="rounded-[2rem] border border-champagne bg-white p-6 shadow-card md:p-10">
          <p className="text-xs uppercase tracking-[0.22em] text-teal">{post.category}</p>
          <h1 className="mt-3 max-w-4xl font-serif text-5xl text-charcoal">{post.title}</h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-stone md:text-base">{post.intro}</p>
          <p className="mt-4 text-xs uppercase tracking-[0.16em] text-stone">
            Published{" "}
            {new Date(post.publishDate).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric"
            })}
            {" "}• {post.readTime}
          </p>
          <div className="relative mt-6 h-72 overflow-hidden rounded-3xl md:h-[26rem]">
            <Image src={post.heroImage} alt={`${post.title} feature image`} fill className="object-cover" />
          </div>
        </header>

        <section className="prose-luxe rounded-3xl border border-champagne bg-white p-7 shadow-card">
          <p>{post.excerpt}</p>
          {post.sections.map((section) => (
            <div key={section.heading} className="mt-8">
              <h2 className="text-3xl">{section.heading}</h2>
              <p className="mt-3">{section.body}</p>
            </div>
          ))}
        </section>

        <section className="rounded-3xl border border-champagne bg-gradient-to-r from-ivory to-white p-8 shadow-card">
          <h2 className="font-serif text-4xl text-charcoal">Ready for a Personalized Plan?</h2>
          <p className="mt-3 text-sm text-stone">
            Treatment outcomes vary by individual. Consultation helps us determine candidacy and build your best next steps.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <BookButton label="Book Consultation" />
            <Link href="/services" className="rounded-full border border-charcoal px-6 py-3 text-sm font-semibold text-charcoal">
              View Treatments
            </Link>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
            <h2 className="font-serif text-3xl text-charcoal">Related Services</h2>
            <ul className="mt-4 space-y-3 text-sm text-stone">
              {relatedServices.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="font-semibold text-teal hover:text-charcoal">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
            <h2 className="font-serif text-3xl text-charcoal">Related Concerns</h2>
            <ul className="mt-4 space-y-3 text-sm text-stone">
              {relatedConcerns.map((concern) => (
                <li key={concern.slug}>
                  <Link href={`/concerns/${concern.slug}`} className="font-semibold text-teal hover:text-charcoal">
                    {concern.title}
                  </Link>
                </li>
              ))}
            </ul>
          </article>
        </section>

        <section className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
          <h2 className="font-serif text-3xl text-charcoal">FAQ</h2>
          <div className="mt-6">
            <FaqAccordion items={post.faq} />
          </div>
        </section>

        <footer className="rounded-3xl border border-champagne bg-white p-6 text-sm text-stone shadow-card">
          Disclaimer: Educational content only. This article is not a substitute for personalized medical advice. Consultation is required for treatment candidacy.
        </footer>
      </article>
    </>
  );
}
