import BlogPageContent from "@/components/blog/blog-page-content";
import { blogPosts } from "@/data/blog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engineering Articles & Technical Guides",
  description:
    "Technical articles by Soufiane Hamdach on Next.js, NestJS, React Native, Web Crypto E2EE, BullMQ, and Model Context Protocol (MCP) servers.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Engineering Articles & Technical Guides — Soufiane Hamdach",
    description:
      "Technical articles on full-stack architecture, real-time systems, mobile engineering, and AI/MCP tooling.",
    url: "https://soufianehamdach.me/blog",
    images: ["/og.png"],
  },
};

export default function BlogPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      "@id": "https://soufianehamdach.me/blog#blog",
      url: "https://soufianehamdach.me/blog",
      name: "Soufiane Hamdach — Engineering Blog",
      description:
        "Technical articles on Next.js, NestJS, React Native, real-time WebSockets, E2EE, and AI/MCP tooling.",
      author: {
        "@id": "https://soufianehamdach.me/#person",
      },
      blogPost: blogPosts.map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        url: `https://soufianehamdach.me/blog/${post.slug}`,
        author: {
          "@id": "https://soufianehamdach.me/#person",
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      name: "Breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://soufianehamdach.me",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Articles",
          item: "https://soufianehamdach.me/blog",
        },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogPageContent />
    </>
  );
}
