import { ProjectUrl } from "@/components/projects/project-url";
import { Reveal } from "@/components/ui/reveal";
import { blogPosts } from "@/data/blog";
import { projects } from "@/data/projects";
import fs from "fs";
import { MDXRemote } from "next-mdx-remote/rsc";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import path from "path";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.seoTitle ?? project.title,
    description: project.description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — Soufiane Hamdach`,
      description: project.description,
      url: `https://soufianehamdach.me/projects/${project.slug}`,
      images: [
        {
          url: project.image,
          width: 1200,
          height: 630,
          alt: `${project.title} — ${project.description}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Soufiane Hamdach`,
      description: project.description,
      images: [project.image],
    },
  };
}

const mdxComponents = {
  h2: (props: React.ComponentProps<"h2">) => (
    <h2
      className="text-xl  text-foreground mt-12 mb-4"
      {...props}
    />
  ),
  h3: (props: React.ComponentProps<"h3">) => (
    <h3 className="text-xl font-semibold text-foreground mt-8 mb-3" {...props} />
  ),
  p: (props: React.ComponentProps<"p">) => (
    <p className="text-muted leading-relaxed mb-4" {...props} />
  ),
  ul: (props: React.ComponentProps<"ul">) => (
    <ul className="text-muted leading-relaxed mb-4 space-y-2 ml-4" {...props} />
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

    <strong className="text-foreground font-semibold font-exposure italic"
      style={{ fontFamily: "Exposure-30" }} {...props} />
  ),
  a: (props: React.ComponentProps<"a">) => (
    <a
      className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground transition-colors duration-200"
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    />
  ),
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

export default async function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const mdxPath = path.join(
    process.cwd(),
    "src",
    "content",
    "projects",
    `${slug}.mdx`
  );

  let mdxSource: string;
  try {
    mdxSource = fs.readFileSync(mdxPath, "utf-8");
  } catch {
    notFound();
  }

  const projectUrl = `https://soufianehamdach.me/projects/${project.slug}`;
  const relatedPosts = blogPosts.filter((b) => b.projectSlug === project.slug);
  const isGitHubUrl = project.url?.includes("github.com");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": isGitHubUrl ? "SoftwareSourceCode" : "SoftwareApplication",
      name: project.title,
      description: project.longDescription || project.description,
      url: project.url || projectUrl,
      ...(isGitHubUrl && project.url ? { codeRepository: project.url } : {}),
      image: `https://soufianehamdach.me${project.image}`,
      keywords: project.tags.join(", "),
      author: {
        "@id": "https://soufianehamdach.me/#person",
      },
      mainEntityOfPage: projectUrl,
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
          name: "Projects",
          item: "https://soufianehamdach.me/projects",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: project.title,
          item: projectUrl,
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
      <div className="mx-auto max-w-3xl py-16 sm:py-32">
        {/* Back link */}
        <Reveal delay={0}>
          <Link
            href="/projects"
            className="group flex items-center gap-3 mb-12"
          >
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
              <span className="text-foreground font-bold text-xl">Back</span>

          </Link>
        </Reveal>

        {/* Header */}
        <Reveal delay={0.1}>
          <h1 className="text-4xl font-exposure text-foreground font-black mb-3">
            {project.title}
          </h1>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="text-muted text-lg mb-4">{project.description}</p>
        </Reveal>

        {/* Tags */}
        <Reveal delay={0.2}>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 text-xs text-muted rounded-lg bg-foreground/5 shadow-[inset_0_1px_0.25px_0.25px_rgba(255,255,255,0.1)] drop-shadow-lg"
              >
                {tag}
              </span>
            ))}
          </div>
        </Reveal>

        {/* External URL */}
        {project.url && (
          <Reveal delay={0.25}>
            <ProjectUrl url={project.url} />
          </Reveal>
        )}

        {/* Hero image */}
        <Reveal delay={0.3}>
          <div className="relative w-full rounded-lg bg-foreground/5 shadow-[inset_0_1px_0.25px_0.25px_rgba(255,255,255,0.05)] drop-shadow-lg p-px mb-12 overflow-hidden aspect-video">
            <div className="relative w-full h-full rounded-lg overflow-hidden">
              <Image
                src={project.image}
                alt={`Screenshot of ${project.title} — ${project.description}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 672px, 768px"
                className="object-cover object-top"
                priority
              />
            </div>
          </div>
        </Reveal>

        {/* Key Takeaways summary for readers & AI engines */}
        {project.longDescription && (
          <Reveal delay={0.32}>
            <aside className="mb-10 border-l-2 border-foreground/20 pl-5 py-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-foreground mb-2">
                Key Takeaways
              </p>
              <p className="text-sm text-muted leading-relaxed mb-2.5">
                {project.longDescription}
              </p>
              <p className="text-xs text-muted">
                <strong className="text-foreground">Core stack:</strong>{" "}
                {project.tags.join(" · ")}
              </p>
            </aside>
          </Reveal>
        )}

        {/* MDX content */}
        <Reveal delay={0.35}>
          <div className="mdx-content">
            <MDXRemote source={mdxSource} components={mdxComponents} />
          </div>
        </Reveal>

        {relatedPosts.length > 0 && (
          <Reveal delay={0.38}>
            <div className="mt-14 pt-8 border-t border-foreground/10">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted mb-3">
                Related Engineering Articles
              </p>
              <div className="space-y-2">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group block -mx-3 rounded-xl px-3 py-3 hover:bg-foreground/5 transition-colors duration-200"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-sm sm:text-base font-medium text-foreground group-hover:underline underline-offset-4">
                        {post.title}
                      </span>
                      <span className="text-xs text-muted group-hover:text-foreground transition-colors shrink-0">
                        Read →
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed">
                      {post.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </div>
  );
}
