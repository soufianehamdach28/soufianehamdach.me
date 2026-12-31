import ArticleReadTracker from "@/components/blog/article-read-tracker";
// import ArticleReadTracker from "@/components/blog/article-read-tracker";
import { Reveal } from "@/components/ui/reveal";
import { blogPosts } from "@/data/blog";
import { projects } from "@/data/projects";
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
  table: (props: React.ComponentProps<"table">) => (
    <div className="my-8 overflow-x-auto">
      <table className="w-full text-left text-sm border-collapse" {...props} />
    </div>
  ),
  thead: (props: React.ComponentProps<"thead">) => (
    <thead className="border-b border-foreground/15" {...props} />
  ),
  tr: (props: React.ComponentProps<"tr">) => (
    <tr
      className="border-b border-foreground/5 last:border-b-0 transition-colors hover:bg-foreground/[0.02]"
      {...props}
    />
  ),
  th: (props: React.ComponentProps<"th">) => (
    <th
      className="py-3 pr-5 text-xs font-medium uppercase tracking-wider text-foreground/80 whitespace-nowrap"
      {...props}
    />
  ),
  td: (props: React.ComponentProps<"td">) => (
    <td className="py-3.5 pr-5 text-muted leading-relaxed align-top" {...props} />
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
  const relatedProject = post.projectSlug
    ? projects.find((p) => p.slug === post.projectSlug)
    : undefined;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": ["BlogPosting", "TechArticle"],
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
            <span className="text-foreground font-bold text-xl">Articles</span>
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted mb-3">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>·</span>
            <span>{post.readingTime}</span>
            <ArticleReadTracker slug={post.slug} title={post.title} />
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

        {post.keyTakeaways && post.keyTakeaways.length > 0 && (
          <Reveal delay={0.22}>
            <aside className="mb-10 border-l-2 border-foreground/20 pl-5 py-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-foreground mb-2.5">
                Key Takeaways
              </p>
              <ul className="space-y-1.5 text-sm text-muted leading-relaxed list-disc ml-4">
                {post.keyTakeaways.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </aside>
          </Reveal>
        )}

        <Reveal delay={0.25}>
          <div className="mdx-content">
            <MDXRemote source={mdxSource} components={mdxComponents} />
          </div>
        </Reveal>

        {relatedProject && (
          <Reveal delay={0.3}>
            <div className="mt-14 pt-8 border-t border-foreground/10">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted mb-3">
                Related Project
              </p>
              <Link
                href={`/projects/${relatedProject.slug}`}
                className="group block -mx-3 rounded-xl px-3 py-3 hover:bg-foreground/5 transition-colors duration-200"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-base font-medium text-foreground group-hover:underline underline-offset-4">
                    {relatedProject.title}
                  </span>
                  <span className="text-xs text-muted group-hover:text-foreground transition-colors">
                    View case study →
                  </span>
                </div>
                <p className="text-sm text-muted leading-relaxed">
                  {relatedProject.description}
                </p>
              </Link>
            </div>
          </Reveal>
        )}

        <Reveal delay={0.32}>
          <div className="mt-10 pt-6 border-t border-foreground/10 flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
            <span>Building a similar architecture or hiring a full-stack engineer?</span>
            <div className="flex items-center gap-4">
              <Link
                href="/faq"
                className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground transition-colors"
              >
                Read FAQ
              </Link>
              <Link
                href="/#CONTACT"
                className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </Reveal>
      </article>
    </div>
  );
}
