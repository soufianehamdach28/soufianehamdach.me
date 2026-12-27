import { Reveal } from "@/components/ui/reveal";
import { faqItems, type FaqItem } from "@/data/faq";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FAQ — Hiring, Stack & Architecture",
  description:
    "Frequently asked questions about Soufiane Hamdach: availability, full-stack & mobile tech stack (Next.js, NestJS, React Native, Laravel), AI/MCP tooling, and project architecture.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "FAQ — Soufiane Hamdach",
    description:
      "Direct answers about Soufiane Hamdach's engineering background, tech stack, availability, and production projects.",
    url: "https://soufianehamdach.me/faq",
    images: ["/og.png"],
  },
};

const CATEGORIES: FaqItem["category"][] = [
  "Hiring & Availability",
  "Tech Stack & Services",
  "Projects & Architecture",
];

export default function FaqPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": "https://soufianehamdach.me/faq#faqpage",
      url: "https://soufianehamdach.me/faq",
      name: "Frequently Asked Questions — Soufiane Hamdach",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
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
          name: "FAQ",
          item: "https://soufianehamdach.me/faq",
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
        <Reveal delay={0}>
          <Link href="/" className="group flex items-center gap-3 mb-12">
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
            <span className="text-foreground font-bold text-xl">Home</span>
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="text-4xl font-exposure text-foreground font-black mb-3">
            Frequently Asked Questions
          </h1>
          <p className="text-muted text-lg mb-12 leading-relaxed">
            Clear, direct answers about my engineering background, tech stack,
            remote availability, and how my production projects are architected.
          </p>
        </Reveal>

        <div className="space-y-12">
          {CATEGORIES.map((category, catIdx) => {
            const items = faqItems.filter((i) => i.category === category);
            return (
              <Reveal key={category} delay={0.15 + catIdx * 0.05}>
                <section>
                  <h2 className="text-xs font-semibold uppercase tracking-widest text-muted mb-5">
                    {category}
                  </h2>
                  <div className="space-y-6">
                    {items.map((item) => (
                      <div
                        key={item.question}
                        className="rounded-xl border border-foreground/10 bg-foreground/[0.02] p-5"
                      >
                        <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">
                          {item.question}
                        </h3>
                        <p className="text-muted text-sm sm:text-base leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.35}>
          <div className="mt-14 pt-8 border-t border-foreground/10 flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
            <span>Looking for deeper technical write-ups or project case studies?</span>
            <div className="flex items-center gap-4">
              <Link
                href="/projects"
                className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground transition-colors"
              >
                Explore Projects
              </Link>
              <Link
                href="/blog"
                className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground transition-colors"
              >
                Read Blog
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
      </div>
    </div>
  );
}
