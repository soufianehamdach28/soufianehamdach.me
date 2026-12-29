import { Reveal } from "@/components/ui/reveal";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services & Hiring — Freelance & Remote Engineer",
  description:
    "Hire Soufiane Hamdach for full-stack Next.js/NestJS/Laravel web apps, React Native mobile apps, AI/MCP integrations, and real-time E2EE systems. Remote (EN/FR).",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Services & Hiring — Soufiane Hamdach",
    description:
      "Full-stack web & SaaS, React Native mobile apps, AI/MCP servers, and real-time systems. Available for freelance projects and remote engineering roles (EN/FR).",
    url: "https://soufianehamdach.me/services",
    images: ["/og.png"],
  },
};

const SERVICES = [
  {
    name: "Full-Stack Web Apps & SaaS Platforms",
    summary:
      "End-to-end production web applications, SaaS MVPs, and REST APIs built for speed, SEO, and long-term maintainability.",
    stack: ["Next.js", "TypeScript", "NestJS", "Laravel", "PostgreSQL", "Docker"],
    deliverables: [
      "Responsive Next.js App Router frontends with strong Core Web Vitals and SEO",
      "Scalable NestJS or Laravel (PHP) APIs with PostgreSQL/MySQL and Redis caching",
      "Dockerized deployments on AWS EC2 / Nginx with CI-ready architecture",
    ],
    proof: { label: "Sayplaza & GreenScape", href: "/projects/social-network" },
  },
  {
    name: "Cross-Platform Mobile Apps (iOS & Android)",
    summary:
      "Smooth, production-grade mobile applications from a single React Native / Expo TypeScript codebase.",
    stack: ["React Native", "Expo", "TypeScript", "REST APIs", "Geolocation"],
    deliverables: [
      "Marketplace, consumer, and utility apps for iOS and Android",
      "Real-time messaging, geolocation discovery, barcode scanning, and push notifications",
      "Offline-resilient API integration backed by NestJS or Laravel",
    ],
    proof: { label: "Mutqan & SmartStudy-AI", href: "/projects/mutqan" },
  },
  {
    name: "AI Integrations & Model Context Protocol (MCP) Servers",
    summary:
      "Practical AI features and MCP servers that connect LLMs like Claude to your product data without slowing down your app.",
    stack: ["TypeScript", "MCP", "LLM Pipelines", "BullMQ", "Redis", "NestJS"],
    deliverables: [
      "Custom TypeScript MCP servers (stdio & Streamable HTTP) for Claude and AI agents",
      "Asynchronous LLM pipelines (PDF parsing, summaries, RAG/citations) via BullMQ + Redis",
      "Token-efficient payload normalization, caching, and rate-limit protection",
    ],
    proof: { label: "Shopify Product MCP", href: "/projects/shopify-product-mcp" },
  },
  {
    name: "Real-Time Systems & Secure Messaging (E2EE)",
    summary:
      "Low-latency WebSocket architectures and privacy-first direct messaging with browser-native cryptography.",
    stack: ["Socket.IO", "WebSockets", "Redis", "Web Crypto API", "E2EE"],
    deliverables: [
      "Real-time chat, presence, typing indicators, and live notifications",
      "Client-side end-to-end encryption (ECDH P-256, HKDF, AES-256-GCM) with PIN key backup",
      "Per-event rate limiting, encrypted media uploads, and horizontal Redis scaling",
    ],
    proof: {
      label: "Web Crypto E2EE Guide",
      href: "/blog/e2ee-chat-web-crypto-nextjs-nestjs",
    },
  },
];

export default function ServicesPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": "https://soufianehamdach.me/services#service",
      name: "Full-Stack Web, Mobile & AI Engineering Services — Soufiane Hamdach",
      description:
        "Freelance and remote software engineering services specializing in Next.js, React Native, NestJS, Laravel, PostgreSQL, real-time WebSockets, and AI/MCP tooling.",
      provider: {
        "@id": "https://soufianehamdach.me/#person",
      },
      areaServed: ["Europe", "North America", "MENA", "Worldwide (Remote)"],
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: "https://soufianehamdach.me/#CONTACT",
        availableLanguage: ["English", "French", "Arabic"],
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Software Engineering Services",
        itemListElement: SERVICES.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.name,
            description: s.summary,
          },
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
          name: "Services",
          item: "https://soufianehamdach.me/services",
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
            Services &amp; Hiring
          </h1>
          <p className="text-muted text-lg mb-6 leading-relaxed">
            I partner with startups, agencies, and engineering teams worldwide
            on <strong className="text-foreground">freelance projects</strong>{" "}
            and <strong className="text-foreground">full-time remote roles</strong>.
            Based in Morocco (UTC+1), I collaborate fluently in{" "}
            <strong className="text-foreground">English</strong> and{" "}
            <strong className="text-foreground">French</strong> with smooth
            timezone overlap across Europe, North America, and MENA.
          </p>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-12 text-sm">
            <div className="rounded-xl border border-foreground/10 bg-foreground/[0.02] p-4">
              <p className="text-xs uppercase tracking-widest text-muted mb-1">
                Engagement
              </p>
              <p className="font-semibold text-foreground">
                Freelance &amp; Full-Time Remote
              </p>
            </div>
            <div className="rounded-xl border border-foreground/10 bg-foreground/[0.02] p-4">
              <p className="text-xs uppercase tracking-widest text-muted mb-1">
                Timezone
              </p>
              <p className="font-semibold text-foreground">
                Morocco (UTC+1 · EU/US overlap)
              </p>
            </div>
            <div className="rounded-xl border border-foreground/10 bg-foreground/[0.02] p-4">
              <p className="text-xs uppercase tracking-widest text-muted mb-1">
                Languages
              </p>
              <p className="font-semibold text-foreground">
                English · French · Arabic
              </p>
            </div>
          </div>
        </Reveal>

        <div className="space-y-6">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.name} delay={0.16 + idx * 0.05}>
              <section className="rounded-xl border border-foreground/10 bg-foreground/[0.02] p-6">
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  {service.name}
                </h2>
                <p className="text-muted text-sm sm:text-base leading-relaxed mb-4">
                  {service.summary}
                </p>
                <ul className="space-y-1.5 text-sm text-muted list-disc ml-4 mb-4">
                  {service.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-foreground/10">
                  <div className="flex flex-wrap gap-1.5">
                    {service.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-xs text-muted rounded-md bg-foreground/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={service.proof.href}
                    className="text-xs font-medium text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground transition-colors"
                  >
                    See work: {service.proof.label} →
                  </Link>
                </div>
              </section>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.38}>
          <div className="mt-14 rounded-xl border border-foreground/15 bg-foreground/[0.03] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-1">
                Ready to discuss a project or remote role?
              </h2>
              <p className="text-sm text-muted">
                Reach out directly or download my English / French CV in the
                contact section.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/#CONTACT"
                className="inline-flex items-center rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-90 transition-opacity"
              >
                Get in Touch →
              </Link>
              <Link
                href="/faq"
                className="inline-flex items-center rounded-lg border border-foreground/15 px-3.5 py-2 text-sm text-foreground hover:bg-foreground/5 transition-colors"
              >
                FAQ
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
