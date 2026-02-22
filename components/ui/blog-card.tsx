import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/types";

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="overflow-hidden rounded-3xl border border-champagne bg-white shadow-card transition hover:-translate-y-1 hover:shadow-luxe">
      <div className="relative h-52">
        <Image
          src={post.heroImage}
          alt={`${post.title} article cover image`}
          fill
          className="object-cover"
        />
      </div>
      <div className="space-y-4 p-6">
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-teal">
          <span>{post.category}</span>
          <span>{post.readTime}</span>
        </div>
        <h3 className="font-serif text-2xl text-charcoal">{post.title}</h3>
        <p className="text-sm text-stone">{post.excerpt}</p>
        <Link href={`/blog/${post.slug}`} className="inline-flex text-sm font-semibold text-teal hover:text-charcoal">
          Read Resource
        </Link>
      </div>
    </article>
  );
}
