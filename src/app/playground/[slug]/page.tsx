import type { Metadata } from "next";
import { playgroundItems } from "@/data/playground";
import PlaygroundPageContent from "@/components/playground/playground-page-content";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return playgroundItems.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = playgroundItems.find((i) => i.slug === slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.description,
    alternates: {
      canonical: `/playground/${item.slug}`,
    },
    openGraph: {
      title: `${item.title} — Soufiane Hamdach`,
      description: item.description,
      url: `https://soufianehamdach.me/playground/${item.slug}`,
      images: [
        {
          url: item.image,
          width: 640,
          height: 336,
          alt: item.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${item.title} — Soufiane Hamdach`,
      description: item.description,
      images: [item.image],
    },
  };
}

export default async function PlaygroundExperimentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = playgroundItems.find((i) => i.slug === slug);
  if (!item) notFound();

  const pageUrl = `https://soufianehamdach.me/playground/${item.slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: item.title,
      description: item.description,
      url: pageUrl,
      applicationCategory: "WebApplication",
      operatingSystem: "Any",
      keywords: item.tags.join(", "),
      image: `https://soufianehamdach.me${item.image}`,
      author: {
        "@id": "https://soufianehamdach.me/#person",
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
          name: item.title,
          item: pageUrl,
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
      <PlaygroundPageContent slug={slug} />
    </>
  );
}
