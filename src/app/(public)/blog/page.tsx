import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { BlogCover } from "@/components/marketing/BlogCover";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes on learning, teaching, and the work between, from the EDUVANCE faculty.",
};

export default function BlogPage() {
  const [feature, ...rest] = blogPosts;
  return (
    <>
      <header className="pub-head">
        <div className="container-wide">
          <div className="pub-head-grid">
            <div className="mkt-margin-note">
              <span className="num">05</span>
              <span>Journal</span>
            </div>
            <div>
              <h1>Notes on learning and the work between.</h1>
              <p className="lede">
                Short essays from our instructors about practice, teaching, and the parts of learning
                that do not fit on a slide.
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="pub-body">
        <div className="container-wide">
          <article className="blog-feature">
            <Link href={`/blog/${feature.slug}`} aria-label={`Read ${feature.title}`}>
              <BlogCover post={feature} index={0} />
            </Link>
            <div>
              <div className="blog-meta">
                <span>{feature.category}</span>
                <i />
                <span>{formatDate(feature.date)}</span>
                <i />
                <span>{feature.readTime}</span>
              </div>
              <h2>
                <Link href={`/blog/${feature.slug}`}>{feature.title}</Link>
              </h2>
              <p>{feature.excerpt}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 18, flexWrap: "wrap" }}>
                <span style={{ fontSize: 11, color: "var(--ink-3)" }}>By {feature.author}</span>
                <Link className="btn btn-secondary btn-sm" href={`/blog/${feature.slug}`}>
                  Read the essay <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>

          <div className="blog-grid">
            {rest.map((post, index) => (
              <article className="blog-card" key={post.id}>
                <Link href={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>
                  <BlogCover post={post} index={index + 1} />
                </Link>
                <div className="blog-meta">
                  <span>{post.category}</span>
                  <i />
                  <span>{post.readTime}</span>
                </div>
                <h3>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p>{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="read-more">
                  Read <ArrowRight size={12} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
