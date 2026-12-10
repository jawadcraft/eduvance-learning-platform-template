import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { blogBySlug, blogPosts } from "@/data/blog";
import { BlogCover } from "@/components/marketing/BlogCover";
import { Avatar } from "@/components/ui/Avatar";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogBySlug(slug);
  return post ? { title: post.title, description: post.excerpt } : { title: "Article not found" };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogBySlug(slug);
  if (!post) notFound();
  const index = blogPosts.findIndex((item) => item.id === post.id);
  const related = blogPosts.filter((item) => item.id !== post.id).slice(0, 3);

  return (
    <div className="pub-body">
      <div className="container-wide">
        <article className="article-shell">
          <div className="course-breadcrumb">
            <Link href="/blog">Journal</Link> <span>/</span> <span>{post.category}</span>
          </div>
          <header className="article-head" style={{ paddingTop: 12 }}>
            <div className="blog-meta">
              <span className="badge badge-primary">{post.category}</span>
              <span>{post.readTime}</span>
            </div>
            <h1>{post.title}</h1>
            <p className="lede">{post.excerpt}</p>
            <div className="article-author">
              <Avatar name={post.author} size="sm" />
              <span>
                <strong>{post.author}</strong> · {formatDate(post.date)}
              </span>
            </div>
          </header>

          <div className="article-cover">
            <BlogCover post={post} index={index} />
          </div>

          <div className="article-body">
            {post.content.map((paragraph, paragraphIndex) => (
              <p key={paragraphIndex}>{paragraph}</p>
            ))}
          </div>

          <div className="article-foot">
            <Link className="section-link" href="/blog">
              <ArrowLeft size={13} aria-hidden="true" /> Back to the journal
            </Link>
            <div style={{ display: "flex", gap: 6 }}>
              <span className="badge badge-neutral">Essay</span>
              <span className="badge badge-neutral">{post.category}</span>
            </div>
          </div>
        </article>

        <section className="article-related">
          <div className="section-head">
            <h2 className="section-title">
              <span className="idx">MORE</span> Keep reading
            </h2>
          </div>
          <div className="blog-grid">
            {related.map((item, relatedIndex) => (
              <article className="blog-card" key={item.id}>
                <Link href={`/blog/${item.slug}`} aria-label={`Read ${item.title}`}>
                  <BlogCover post={item} index={relatedIndex + 1} />
                </Link>
                <div className="blog-meta">
                  <span>{item.category}</span>
                  <i />
                  <span>{item.readTime}</span>
                </div>
                <h3>
                  <Link href={`/blog/${item.slug}`}>{item.title}</Link>
                </h3>
                <Link href={`/blog/${item.slug}`} className="read-more">
                  Read <ArrowRight size={12} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
