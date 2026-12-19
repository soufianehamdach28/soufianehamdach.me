import { Reveal } from "@/components/ui/reveal";
import { blogPosts } from "@/data/blog";
import fs from "fs";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import { notFound } from "next/navigation";
import path from "path";

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.seoTitle ?? post.title,
    description: post.description,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} — Soufiane Hamdach`,
      description: post.description,
      url: `https://soufianehamdach.me/blog/${post.slug}`,
      type: "article",
      publishedTime: post.date,
      authors: ["Soufiane Hamdach"],
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} — Soufiane Hamdach`,
      description: post.description,
      images: ["/og.png"],
    },
  };
}

function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(year, (month || 1) - 1, day || 1));
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

const mdxComponents = {
  h2: (props: React.ComponentProps<"h2">) => (
    <h2 className="text-xl text-foreground mt-12 mb-4" {...props} />
  ),
  h3: (props: React.ComponentProps<"h3">) => (
    <h3 className="text-lg font-semibold text-foreground mt-8 mb-3" {...props} />
  ),
  p: (props: React.ComponentProps<"p">) => (
    <p className="text-muted leading-relaxed mb-4" {...props} />
  ),
  ul: (props: React.ComponentProps<"ul">) => (
    <ul
      className="text-muted leading-relaxed mb-4 space-y-2 ml-4 list-disc"
      {...props}
    />
  ),
  ol: (props: React.ComponentProps<"ol">) => (
    <ol
      className="text-muted leading-relaxed mb-4 space-y-2 ml-4 list-decimal"
      {...props}
    />
  ),
  li: (props: React.ComponentProps<"li">) => (
    <li className="text-muted leading-relaxed pl-1" {...props} />
  ),
  strong: (props: React.ComponentProps<"strong">) => (
    <strong
      className="text-foreground font-semibold font-exposure italic"
      style={{ fontFamily: "Exposure-30" }}
      {...props}
    />
  ),
  a: (props: React.ComponentProps<"a">) => {
    const isInternal = props.href?.startsWith("/");
    if (isInternal && props.href) {
      return (
        <Link
          href={props.href}
          className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground transition-colors duration-200"
        >
          {props.children}
        </Link>
      );
    }
    return (
      <a
        className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground transition-colors duration-200"
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      />
    );
  },
  blockquote: (props: React.ComponentProps<"blockquote">) => (
    <blockquote
      className="border-l-2 border-foreground/20 pl-4 my-4 text-muted italic"
      {...props}
    />
  ),
  code: (props: React.ComponentProps<"code">) => (
    <code
      className="bg-foreground/5 text-foreground px-1.5 py-0.5 rounded text-sm"
      {...props}
    />
  ),
};

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const mdxPath = path.join(
    process.cwd(),
    "src",
    "content",
    "blog",
    `${slug}.mdx`
  );

  let mdxSource: string;
  try {
    mdxSource = fs.readFileSync(mdxPath, "utf-8");
  } catch {
    notFound();
  }

  const postUrl = `https://soufianehamdach.me/blog/${post.slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.date,
      url: postUrl,
      image: "https://soufianehamdach.me/og.png",
      keywords: post.tags.join(", "),
      author: {
        "@id": "https://soufianehamdach.me/#person",
      },
      publisher: {
        "@id": "https://soufianehamdach.me/#person",
      },
      mainEntityOfPage: postUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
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
          name: "Blog",
          item: "https://soufianehamdach.me/blog",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: post.title,
          item: postUrl,
        },
      ],
    },
  ];

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="mx-auto max-w-3xl py-16 sm:py-32">
        <Reveal delay={0}>
          <Link href="/blog" className="group flex items-center gap-3 mb-12">
            <div className="text-muted group-hover:text-foreground transition-colors duration-200 -ms-1">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15 19l-7-7 7-7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="text-foreground font-bold text-xl">Blog</span>
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex items-center gap-2 text-sm text-muted mb-3">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>·</span>
            <span>{post.readingTime}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-exposure text-foreground font-black mb-4 leading-tight">
            {post.title}
          </h1>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="text-muted text-lg mb-5">{post.description}</p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="flex flex-wrap gap-2 mb-10">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 text-xs text-muted rounded-lg bg-foreground/5 shadow-[inset_0_1px_0.25px_0.25px_rgba(255,255,255,0.1)] drop-shadow-lg"
              >
                {tag}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mdx-content">
            <MDXRemote source={mdxSource} components={mdxComponents} />
          </div>
        </Reveal>
      </article>
    </div>
  );
}
