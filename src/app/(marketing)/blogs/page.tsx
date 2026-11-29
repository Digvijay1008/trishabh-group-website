import { Metadata } from "next";
import { client } from "@/sanity/lib/client";
import BlogsPageClient from "./BlogsPageClient";
import { BLOG_POSTS } from "@/data/blogs";

export const metadata: Metadata = {
  title: "Journal & Insights | Trishabh Group",
  description: "Read the latest news, Mumbai redevelopment guides, PT-slab engineering insights, and Chembur real estate market updates from Trishabh Group.",
};

// Fetch all published blog posts from Sanity and merge with local SEO articles
async function getPosts() {
  const query = `*[_type == "post"] | order(publishedAt desc) {
    title,
    "slug": slug.current,
    excerpt,
    category,
    publishedAt,
    mainImage {
      asset -> { url }
    }
  }`;

  try {
    const rawSanityPosts = await client.fetch(query, {}, { next: { revalidate: 60 } });
    const sanityPosts = Array.isArray(rawSanityPosts)
      ? rawSanityPosts.filter(
          (p: { title?: string; excerpt?: string }) =>
            p.title?.trim().toLowerCase() !== "hello" &&
            !p.excerpt?.toLowerCase().includes("sample post")
        )
      : [];
    if (sanityPosts.length > 0) {
      const existingSlugs = new Set(sanityPosts.map((p: { slug: string }) => p.slug));
      return [...sanityPosts, ...BLOG_POSTS.filter((p) => !existingSlugs.has(p.slug))];
    }
    return BLOG_POSTS;
  } catch {
    return BLOG_POSTS;
  }
}

export default async function BlogsPage() {
  const posts = await getPosts();
  return <BlogsPageClient posts={posts} />;
}
