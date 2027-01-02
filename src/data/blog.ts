export interface BlogPost {
  title: string;
  seoTitle?: string;
  slug: string;
  description: string;
  date: string;
  readingTime: string;
  tags: string[];
  projectSlug?: string;
  keyTakeaways?: string[];
}

export const blogPosts: BlogPost[] = [
  {
    title: "Laravel vs. NestJS for Production APIs in 2027: Architecture Trade-Offs",
    seoTitle: "Laravel vs NestJS for Production APIs (2027)",
    slug: "laravel-vs-nestjs-enterprise-apis",
    description:
      "Practical 2027 comparison of Laravel (PHP) vs. NestJS (TypeScript) for production APIs paired with Next.js and React Native—ORMs, queues, and WebSockets.",
    date: "2027-01-02",
    readingTime: "5 min read",
    tags: ["Laravel", "NestJS", "Next.js", "PostgreSQL", "MySQL", "Architecture"],
    keyTakeaways: [
      "Laravel excels at rapid enterprise CRUD APIs and SaaS backends with Eloquent ORM, Sanctum auth, and Horizon queues built in.",
      "NestJS excels when sharing TypeScript types with Next.js/React Native or running high-concurrency Socket.IO, BullMQ, and AI/MCP workloads.",
      "Both backends pair cleanly with a Next.js App Router frontend over REST/JSON and run reliably with Docker, Redis, and PostgreSQL/MySQL.",
    ],
  },
  {
    title: "MCP Server Transport Architecture: stdio vs. Streamable HTTP in TypeScript",
    seoTitle: "MCP Transports: stdio vs Streamable HTTP",
    slug: "mcp-transport-architecture-stdio-vs-streamable-http",
    description:
      "A practical TypeScript comparison of stdio vs. Streamable HTTP transports for Model Context Protocol (MCP) servers, from building Shopify Product MCP.",
    date: "2026-12-27",
    readingTime: "6 min read",
    tags: ["MCP", "TypeScript", "AI Agents", "Architecture", "Node.js"],
    projectSlug: "shopify-product-mcp",
    keyTakeaways: [
      "Decouple MCP tool registration into a transport-agnostic createMcpServer() factory to support both stdio and Streamable HTTP without code duplication.",
      "In stdio mode, never write logs to stdout—route all diagnostics to stderr to avoid breaking JSON-RPC framing.",
      "Normalize and strip verbose upstream JSON/HTML payloads before returning tool outputs to cut LLM token usage by 60–75%.",
    ],
  },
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
    keyTakeaways: [
      "Browser-native Web Crypto API (ECDH P-256 + HKDF + AES-256-GCM) enables zero-dependency 1-on-1 E2EE in Next.js.",
      "Encrypting attachments client-side before upload ensures the NestJS server and object storage never see plaintext media.",
      "PIN-derived key wrapping provides multi-device recovery while keeping raw private keys off the server.",
    ],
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
    keyTakeaways: [
      "Public Shopify JSON endpoints allow AI agents to browse catalogs, variants, and pricing without merchant API keys.",
      "Strongly typed Zod tool schemas reduce malformed tool calls and make multi-store product comparisons reliable.",
    ],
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
    keyTakeaways: [
      "Offloading PDF extraction and LLM generation to BullMQ + Redis workers prevents mobile HTTP timeouts.",
      "Chunk-level metadata persistence enables grounded citation answers instead of unverified LLM summaries.",
    ],
  },
];
