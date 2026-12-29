import type { Metadata } from "next";
import ProjectsPageContent from "@/components/projects/projects-page-content";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Software projects by Soufiane Hamdach including full-stack platforms, mobile apps, and AI/MCP tooling. React Native, Next.js, NestJS, and PostgreSQL.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": "https://soufianehamdach.me/projects#collection",
      url: "https://soufianehamdach.me/projects",
      name: "Projects — Soufiane Hamdach",
      description:
        "Full-stack web platforms, React Native mobile apps, and AI/MCP developer tools built by Soufiane Hamdach.",
      author: {
        "@id": "https://soufianehamdach.me/#person",
      },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `https://soufianehamdach.me/projects/${project.slug}`,
          name: project.title,
          description: project.description,
        })),
      },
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
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectsPageContent />
    </>
  );
}
