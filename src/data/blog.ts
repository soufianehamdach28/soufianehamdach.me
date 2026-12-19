export interface BlogPost {
  title: string;
  seoTitle?: string;
  slug: string;
  description: string;
  date: string;
  readingTime: string;
  tags: string[];
  projectSlug?: string;
}

export const blogPosts: BlogPost[] = [
  {
    title: "Building End-to-End Encrypted Chat with Web Crypto API in Next.js & NestJS",
    seoTitle: "E2EE Chat with Web Crypto, Next.js & NestJS",
    slug: "e2ee-chat-web-crypto-nextjs-nestjs",
    description:
      "How I designed browser-native 1-on-1 end-to-end encryption using ECDH P-256, HKDF, and AES-256-GCM with encrypted media and PIN key backup in Sayplaza.",
    date: "2026-12-10",
    readingTime: "6 min read",
    tags: ["Next.js", "NestJS", "Web Crypto API", "E2EE", "Socket.IO"],
    projectSlug: "social-network",
  },
  {
    title: "Building a Shopify Product Catalog MCP Server for Claude & AI Agents",
    seoTitle: "Shopify Product Catalog MCP Server Guide",
    slug: "shopify-product-catalog-mcp-server",
    description:
      "Designing a Model Context Protocol (MCP) server over Streamable HTTP and stdio to let AI agents search, filter, and compare public Shopify store catalogs.",
    date: "2026-11-24",
    readingTime: "5 min read",
    tags: ["MCP", "TypeScript", "AI Agents", "Shopify", "Node.js"],
    projectSlug: "shopify-product-mcp",
  },
  {
    title: "Async AI Study Pipelines in React Native with NestJS, BullMQ, and Redis",
    seoTitle: "Async AI Pipelines with NestJS & BullMQ",
    slug: "async-ai-pipelines-react-native-nestjs-bullmq",
    description:
      "Offloading PDF parsing, LLM summarization, flashcard generation, and grounded citations to background queues so mobile clients stay fast and responsive.",
    date: "2026-11-08",
    readingTime: "5 min read",
    tags: ["React Native", "NestJS", "BullMQ", "Redis", "LLM"],
    projectSlug: "smartstudy-ai",
  },
];
