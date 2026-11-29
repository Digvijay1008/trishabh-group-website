import { Metadata } from "next";
import { client } from "@/sanity/lib/client";
import BlogDetailClient from "./BlogDetailClient";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/data/blogs";

async function getPost(slug: string) {
  const query = `*[_type == "post" && slug.current == $slug][0] {
    title,
    "slug": slug.current,
    excerpt,
    category,
    publishedAt,
    body,
    mainImage {
      asset -> { url }
    }
  }`;
  try {
    const sanityPost = await client.fetch(query, { slug }, { next: { revalidate: 60 } });
    if (sanityPost) return sanityPost;
  } catch {
    // Fall back to local SEO blog posts
  }
  return BLOG_POSTS.find((p) => p.slug === slug) ?? null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  return {
    title: post ? `${post.title} | Trishabh Group` : "Blog | Trishabh Group",
    description: post?.metaDescription || post?.excerpt || "",
    keywords: post?.keywords ?? undefined,
    openGraph: post
      ? {
          title: post.title,
          description: post.metaDescription || post.excerpt,
          type: "article",
          publishedTime: post.publishedAt,
        }
      : undefined,
  };
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  return <BlogDetailClient post={post} />;
}
