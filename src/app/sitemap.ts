import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { courses } from "@/data/courses";
import { instructors } from "@/data/instructors";
import { categories } from "@/data/categories";
import { blogPosts } from "@/data/blog";

export const dynamic = "force-static";

const base = SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-10");
  const staticRoutes = [
    "",
    "/courses",
    "/categories",
    "/instructors",
    "/search",
    "/about",
    "/pricing",
    "/contact",
    "/blog",
    "/help",
    "/faq",
    "/login",
    "/register",
  ];
  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.7,
    })),
    ...courses.map((course) => ({
      url: `${base}/courses/${course.slug}`,
      lastModified: new Date(course.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...categories.map((category) => ({
      url: `${base}/categories/${category.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...instructors.map((instructor) => ({
      url: `${base}/instructors/${instructor.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...blogPosts.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
