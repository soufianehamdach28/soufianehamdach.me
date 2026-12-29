#!/usr/bin/env node
/**
 * Local SEO, AEO & GEO Audit Script for soufianehamdach.me
 * Powered by free Google AI Studio (Gemini) API + deterministic technical checks.
 *
 * Usage:
 *   bun run seo:audit                       (Technical SEO + Gemini SEO/AEO report)
 *   bun run aeo:check                       (or: bun run seo:audit -- --aeo)
 *   bun run geo:check                       (or: bun run seo:audit -- --geo)
 *   bun run seo:audit -- --aeo --geo        (Run both AEO + live GEO citation check)
 *   bun run seo:audit -- --url=http://localhost:3000
 *   bun run seo:audit -- --no-ai
 *   bun run seo:audit -- --model=gemini-3.5-flash-lite
 */

import fs from "node:fs";
import path from "node:path";

const DEFAULT_BASE_URL = "https://soufianehamdach.me";
const DEFAULT_MODEL = "gemini-3.5-flash-lite";
const TARGET_DOMAIN = "soufianehamdach.me";
const TARGET_GITHUB = "github.com/soufianehamdach28";

const AI_BOTS = [
  "OAI-SearchBot",
  "GPTBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "Google-Extended",
];

const GEO_QUERIES = [
  "Who is Soufiane Hamdach?",
  "Soufiane Hamdach full stack developer portfolio projects",
  "Shopify product catalog MCP server TypeScript",
  "MCP server stdio vs Streamable HTTP TypeScript comparison",
  "Full-stack Next.js and NestJS developer in Morocco",
];

function parseArgs(argv) {
  const args = {
    url: DEFAULT_BASE_URL,
    model: DEFAULT_MODEL,
    noAi: false,
    aeo: false,
    geo: false,
  };
  for (const raw of argv) {
    if (raw.startsWith("--url=")) {
      args.url = raw.slice("--url=".length).replace(/\/+$/, "");
    } else if (raw.startsWith("--model=")) {
      args.model = raw.slice("--model=".length);
    } else if (raw === "--no-ai") {
      args.noAi = true;
    } else if (raw === "--aeo") {
      args.aeo = true;
    } else if (raw === "--geo") {
      args.geo = true;
    }
  }
  return args;
}

function loadEnvKey(keyName) {
  if (process.env[keyName]) return process.env[keyName].trim();
  for (const file of [".env.local", ".env"]) {
    const fullPath = path.resolve(process.cwd(), file);
    if (!fs.existsSync(fullPath)) continue;
    const lines = fs.readFileSync(fullPath, "utf8").split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const k = trimmed.slice(0, eq).trim();
      if (k !== keyName) continue;
      let v = trimmed.slice(eq + 1).trim();
      if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
        v = v.slice(1, -1);
      }
      if (v) return v;
    }
  }
  return "";
}

async function fetchText(url) {
  const start = Date.now();
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "SoufianeAEOAudit/1.0 (+https://soufianehamdach.me)" },
      redirect: "follow",
    });
    const text = await res.text();
    return { ok: res.ok, status: res.status, ms: Date.now() - start, text, url: res.url };
  } catch (err) {
    return { ok: false, status: 0, ms: Date.now() - start, text: "", error: String(err), url };
  }
}

function decodeEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'");
}

function extractFirst(html, regex) {
  const match = html.match(regex);
  return match ? decodeEntities(match[1].replace(/\s+/g, " ").trim()) : "";
}

function extractAll(html, regex) {
  const results = [];
  let m;
  while ((m = regex.exec(html)) !== null) {
    results.push(decodeEntities(m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()));
  }
  return results;
}

function extractJsonLd(html) {
  const blocks = [];
  const regex = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = regex.exec(html)) !== null) {
    try {
      const parsed = JSON.parse(m[1]);
      const items = Array.isArray(parsed)
        ? parsed
        : parsed["@graph"]
          ? parsed["@graph"]
          : [parsed];
      for (const item of items) {
        if (item && typeof item === "object") {
          blocks.push({ valid: true, type: item["@type"] || "Unknown", raw: item });
        }
      }
    } catch (err) {
      blocks.push({ valid: false, type: "INVALID_JSON", error: String(err) });
    }
  }
  return blocks;
}

function extractSitemapUrls(xml, baseUrl) {
  const urls = [];
  const regex = /<loc>(.*?)<\/loc>/gi;
  let m;
  while ((m = regex.exec(xml)) !== null) {
    const loc = m[1].trim();
    try {
      const parsed = new URL(loc);
      urls.push(`${baseUrl}${parsed.pathname}${parsed.search}`);
    } catch {
      urls.push(loc);
    }
  }
  return [...new Set(urls)];
}

function checkLeaks(text) {
  const leaks = [];
  if (/soufiane\.hamdach28@gmail\.com/i.test(text)) leaks.push("plaintext email");
  if (/\b(taza|oujda)\b/i.test(text)) leaks.push("city name (taza/oujda)");
  return leaks;
}

function auditHtmlPage(pagePath, res) {
  const issues = [];
  if (!res.ok) {
    return {
      path: pagePath,
      status: res.status,
      ms: res.ms,
      title: "",
      description: "",
      canonical: "",
      h1s: [],
      jsonLdTypes: [],
      issues: [`HTTP ${res.status} (${res.error || "request failed"})`],
    };
  }

  const html = res.text;
  const title = extractFirst(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
  const description =
    extractFirst(html, /<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i) ||
    extractFirst(html, /<meta[^>]*content=["']([^"']*)["'][^>]*name=["']description["']/i);
  const canonical =
    extractFirst(html, /<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i) ||
    extractFirst(html, /<link[^>]*href=["']([^"']*)["'][^>]*rel=["']canonical["']/i);
  const ogImage =
    extractFirst(html, /<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']*)["']/i) ||
    extractFirst(html, /<meta[^>]*content=["']([^"']*)["'][^>]*property=["']og:image["']/i);
  const h1s = extractAll(html, /<h1[^>]*>([\s\S]*?)<\/h1>/gi);
  const jsonLd = extractJsonLd(html);

  if (!title) issues.push("Missing <title>");
  else if (title.length < 25 || title.length > 70) {
    issues.push(`<title> length is ${title.length} chars (ideal 30–65)`);
  }

  if (!description) issues.push("Missing meta description");
  else if (description.length < 70 || description.length > 165) {
    issues.push(`Meta description length is ${description.length} chars (ideal 70–160)`);
  }

  if (!canonical) issues.push("Missing canonical link");
  if (!ogImage) issues.push("Missing og:image");
  if (h1s.length === 0) issues.push("Missing <h1>");
  if (h1s.length > 1) issues.push(`Multiple <h1> tags (${h1s.length})`);

  const invalidSchemas = jsonLd.filter((s) => !s.valid);
  if (invalidSchemas.length > 0) issues.push("Invalid JSON-LD syntax detected");
  if (jsonLd.length === 0) issues.push("No JSON-LD structured data found");

  const leaks = checkLeaks(html);
  for (const leak of leaks) issues.push(`Privacy check: found ${leak}`);

  return {
    path: pagePath,
    status: res.status,
    ms: res.ms,
    title,
    description,
    canonical,
    h1s,
    jsonLd,
    jsonLdTypes: jsonLd.map((s) => (Array.isArray(s.type) ? s.type.join("+") : s.type)),
    hasKeyTakeaways: /Key Takeaways/i.test(html),
    hasTable: /<table\b/i.test(html),
    issues,
  };
}

function runAeoChecks(robotsTxt, llmsTxt, llmsFullTxt, pageResults) {
  const checks = [];

  // 1. AI crawler allowances in robots.txt
  const missingBots = AI_BOTS.filter((bot) => !new RegExp(bot, "i").test(robotsTxt));
  checks.push({
    name: "AI crawlers in robots.txt",
    ok: missingBots.length === 0,
    detail:
      missingBots.length === 0
        ? `All ${AI_BOTS.length} major AI bots explicitly allowed`
        : `Missing: ${missingBots.join(", ")}`,
  });

  // 2. llms.txt & llms-full.txt readiness
  const llmsHasFaq = /\/faq/i.test(llmsTxt) && /\/faq/i.test(llmsFullTxt);
  const llmsHasBlog = /\/blog/i.test(llmsTxt) && /\/blog/i.test(llmsFullTxt);
  checks.push({
    name: "llms.txt & llms-full.txt coverage",
    ok: llmsTxt.length > 500 && llmsFullTxt.length > 1500 && llmsHasFaq && llmsHasBlog,
    detail: `llms.txt (${llmsTxt.length} B), llms-full.txt (${llmsFullTxt.length} B), FAQ=${llmsHasFaq}, Blog=${llmsHasBlog}`,
  });

  // 3. FAQPage JSON-LD & answer length check (ideal 30-90 words for AI answer extraction)
  const faqPage = pageResults.find((p) => p.path === "/faq");
  const faqSchema = faqPage?.jsonLd?.find((s) => s.valid && s.type === "FAQPage")?.raw;
  const faqEntities = Array.isArray(faqSchema?.mainEntity) ? faqSchema.mainEntity : [];
  const wordCounts = faqEntities.map((q) =>
    String(q?.acceptedAnswer?.text || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean).length,
  );
  const idealAnswers = wordCounts.filter((w) => w >= 25 && w <= 95).length;
  checks.push({
    name: "FAQPage schema & answer extractability",
    ok: faqEntities.length >= 5 && idealAnswers === faqEntities.length,
    detail:
      faqEntities.length > 0
        ? `${faqEntities.length} Q&As found, ${idealAnswers}/${faqEntities.length} in ideal 25–95 word answer range`
        : "No FAQPage JSON-LD found on /faq",
  });

  // 4. BlogPosting schema + Key Takeaways coverage
  const blogDetailPages = pageResults.filter((p) => p.path.startsWith("/blog/"));
  const withSchema = blogDetailPages.filter((p) =>
    p.jsonLdTypes.some((t) => t.includes("BlogPosting")),
  ).length;
  const withTakeaways = blogDetailPages.filter((p) => p.hasKeyTakeaways).length;
  checks.push({
    name: "BlogPosting schema & Key Takeaways",
    ok:
      blogDetailPages.length > 0 &&
      withSchema === blogDetailPages.length &&
      withTakeaways === blogDetailPages.length,
    detail: `${withSchema}/${blogDetailPages.length} have BlogPosting JSON-LD, ${withTakeaways}/${blogDetailPages.length} have Key Takeaways`,
  });

  // 5. Entity Graph (@id anchoring on homepage)
  const home = pageResults.find((p) => p.path === "/");
  const hasPerson = home?.jsonLdTypes?.includes("Person");
  const hasProfile = home?.jsonLdTypes?.includes("ProfilePage");
  const hasWebsite = home?.jsonLdTypes?.includes("WebSite");
  checks.push({
    name: "Homepage Entity Graph (Person + ProfilePage + WebSite)",
    ok: Boolean(hasPerson && hasProfile && hasWebsite),
    detail: `Found: [${(home?.jsonLdTypes || []).join(", ")}]`,
  });

  return checks;
}

function runGeoReadinessChecks(rssXml, llmsTxt, llmsFullTxt, pageResults) {
  const checks = [];
  const blogDetailPages = pageResults.filter((p) => p.path.startsWith("/blog/"));

  // 1. Original research / comparison tables
  const withTables = blogDetailPages.filter((p) => p.hasTable).length;
  checks.push({
    name: "Original structured content (comparison tables)",
    ok: withTables >= 1,
    detail: `${withTables}/${blogDetailPages.length} blog articles include structured HTML comparison tables`,
  });

  // 2. Syndication feed (/rss.xml)
  const rssItemCount = (rssXml.match(/<item>/gi) || []).length;
  checks.push({
    name: "RSS 2.0 syndication feed (/rss.xml)",
    ok: rssItemCount >= blogDetailPages.length && rssItemCount > 0,
    detail: `${rssItemCount} <item> entries in /rss.xml (matches ${blogDetailPages.length} blog posts)`,
  });

  // 3. Entity sameAs third-party authority links
  const home = pageResults.find((p) => p.path === "/");
  const personSchema = home?.jsonLd?.find((s) => s.valid && s.type === "Person")?.raw;
  const sameAs = Array.isArray(personSchema?.sameAs) ? personSchema.sameAs : [];
  checks.push({
    name: "Third-party authority graph (Person.sameAs)",
    ok: sameAs.length >= 2,
    detail: sameAs.length ? `Linked profiles: ${sameAs.join(", ")}` : "Missing sameAs links",
  });

  // 4. Author attribution & Key Takeaways
  const withTakeaways = blogDetailPages.filter((p) => p.hasKeyTakeaways).length;
  checks.push({
    name: "Citable Key Takeaways blocks on articles",
    ok: blogDetailPages.length > 0 && withTakeaways === blogDetailPages.length,
    detail: `${withTakeaways}/${blogDetailPages.length} articles include a structured Key Takeaways summary`,
  });

  // 5. AI-referenceable docs (llms.txt + llms-full.txt)
  checks.push({
    name: "AI-referenceable documentation (llms.txt & llms-full.txt)",
    ok: llmsTxt.length > 500 && llmsFullTxt.length > 2000,
    detail: `llms.txt (${llmsTxt.length} B) + llms-full.txt (${llmsFullTxt.length} B)`,
  });

  return checks;
}

async function runGeoLiveChecks(apiKey, model) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const results = [];
  let groundingQuotaBlocked = false;

  for (const query of GEO_QUERIES) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `Answer concisely using current web search results: ${query}`,
                },
              ],
            },
          ],
          tools: [{ google_search: {} }],
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 500,
          },
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        if (res.status === 429) {
          groundingQuotaBlocked = true;
          break;
        }
        results.push({
          query,
          error: `HTTP ${res.status}: ${errText.slice(0, 160)}`,
          mentioned: false,
          citedDomain: false,
          citedGitHub: false,
          sources: [],
          snippet: "",
        });
        continue;
      }

      const data = await res.json();
      const candidate = data?.candidates?.[0];
      const answer =
        candidate?.content?.parts?.map((p) => p.text || "").join("")?.trim() || "";
      const chunks = candidate?.groundingMetadata?.groundingChunks || [];
      const sources = chunks
        .map((c) => ({
          title: c?.web?.title || "",
          uri: c?.web?.uri || "",
        }))
        .filter((s) => s.title || s.uri);

      const combined = `${answer} ${sources.map((s) => `${s.title} ${s.uri}`).join(" ")}`;
      const mentioned = /soufiane\s+hamdach/i.test(combined);
      const citedDomain = new RegExp(TARGET_DOMAIN.replace(".", "\\."), "i").test(combined);
      const citedGitHub = new RegExp(TARGET_GITHUB.replace(/[./]/g, "\\$&"), "i").test(combined);

      results.push({
        query,
        mentioned,
        citedDomain,
        citedGitHub,
        sources: sources.slice(0, 5),
        snippet: answer.replace(/\s+/g, " ").slice(0, 220),
      });
    } catch (err) {
      results.push({
        query,
        error: String(err),
        mentioned: false,
        citedDomain: false,
        citedGitHub: false,
        sources: [],
        snippet: "",
      });
    }
  }

  return { results, groundingQuotaBlocked };
}

async function runGeminiGeoAudit(apiKey, model, snapshot) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const prompt = `You are a Generative Engine Optimization (GEO) specialist auditing https://soufianehamdach.me (Soufiane Hamdach — Full Stack Developer & Mobile Engineer in Morocco).

Snapshot of his site's GEO signals (llms.txt, RSS, blog articles, tables, schemas, FAQ):
\`\`\`json
${JSON.stringify(snapshot, null, 2)}
\`\`\`

Give a concise Markdown GEO report with:
1. **GEO Authority & Citability Score (/100)** and a 2-sentence explanation.
2. **Citation Strength by Topic** (rate 1–10 how strongly AI systems can accurately reference his site for: MCP/AI Agents, Web Crypto E2EE, NestJS/Next.js Full-Stack, React Native Mobile, Laravel).
3. **Top 3 Off-Site & Content GEO Moves** to increase real third-party citations across ChatGPT, Perplexity, Claude, and Google AI Overviews.`;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.3, maxOutputTokens: 1500 },
    }),
  });
  if (!res.ok) {
    throw new Error(`Gemini API HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
  }
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim() || "";
}

async function runGeminiAudit(apiKey, model, snapshot) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const prompt = `You are a senior SEO & AEO (Answer Engine Optimization) strategist auditing a developer portfolio website for Soufiane Hamdach (https://soufianehamdach.me).

Below is a live technical crawl snapshot of the website (pages, metadata, JSON-LD types, robots.txt, and llms.txt):

\`\`\`json
${JSON.stringify(snapshot, null, 2)}
\`\`\`

Produce a concise, actionable Markdown report with these exact sections:
1. **Overall SEO & AEO Score**: Give a score out of 100 and a 2-sentence summary of strengths and biggest gap.
2. **Entity & Keyword Positioning**: Evaluate how clearly Google and LLMs (ChatGPT, Perplexity, Claude, Gemini) understand Soufiane's role, tech stack, and location (Morocco — note: city names are intentionally omitted for privacy, do NOT recommend adding a city).
3. **AI Assistant Recommendation Simulation**: Score (1–10) how likely an AI assistant is to recommend Soufiane Hamdach for each of these 5 queries, with 1 sentence of reasoning each:
   - "Full-Stack Developer in Morocco Next.js NestJS"
   - "Shopify MCP server TypeScript developer"
   - "React Native mobile app developer with AI integration"
   - "End-to-end encrypted chat Next.js Web Crypto API"
   - "Hire freelance full-stack Laravel and Next.js engineer"
4. **Top 5 Quick Wins**: Specific, high-impact improvements to titles, descriptions, schema, llms.txt, or internal linking.
5. **3 High-Impact Blog Post Ideas**: Concrete technical article titles and target keywords that leverage his existing projects (SmartStudy-AI, SayPlaza, Shopify Product MCP, Mutqan, GreenScape, WordWeaver, 5Link) to win more organic & AI citations.`;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 2500,
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API HTTP ${res.status}: ${errText}`);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("") || "";
  if (!text) {
    throw new Error("Gemini API returned an empty response.");
  }
  return text.trim();
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const apiKey = loadEnvKey("GEMINI_API_KEY");

  console.log(`\n🔍 Auditing ${args.url} ...\n`);

  // 1. Core AEO/SEO/GEO discovery files
  const [robotsRes, sitemapRes, rssRes, llmsRes, llmsFullRes] = await Promise.all([
    fetchText(`${args.url}/robots.txt`),
    fetchText(`${args.url}/sitemap.xml`),
    fetchText(`${args.url}/rss.xml`),
    fetchText(`${args.url}/llms.txt`),
    fetchText(`${args.url}/llms-full.txt`),
  ]);

  const discoveryChecks = [
    { name: "/robots.txt", res: robotsRes },
    { name: "/sitemap.xml", res: sitemapRes },
    { name: "/rss.xml", res: rssRes },
    { name: "/llms.txt", res: llmsRes },
    { name: "/llms-full.txt", res: llmsFullRes },
  ].map(({ name, res }) => ({
    name,
    status: res.status,
    ok: res.ok,
    bytes: res.text.length,
    leaks: checkLeaks(res.text),
  }));

  console.log("── Discovery Files ───────────────────────────────────────");
  for (const d of discoveryChecks) {
    const icon = d.ok && d.leaks.length === 0 ? "✅" : "⚠️";
    const leakNote = d.leaks.length ? ` | LEAK: ${d.leaks.join(", ")}` : "";
    console.log(`${icon} ${d.name.padEnd(16)} HTTP ${d.status} (${d.bytes} bytes)${leakNote}`);
  }

  // 2. Crawl all pages from sitemap.xml (fallback to core routes)
  let pageUrls = sitemapRes.ok ? extractSitemapUrls(sitemapRes.text, args.url) : [];
  if (pageUrls.length === 0) {
    pageUrls = [`${args.url}/`, `${args.url}/projects`, `${args.url}/blog`];
  }

  const pageResults = await Promise.all(
    pageUrls.map(async (u) => {
      const res = await fetchText(u);
      const pathname = new URL(u).pathname || "/";
      return auditHtmlPage(pathname, res);
    }),
  );

  console.log("\n── Page Technical Checks ─────────────────────────────────");
  let totalIssues = 0;
  for (const p of pageResults) {
    totalIssues += p.issues.length;
    const icon = p.issues.length === 0 ? "✅" : "⚠️";
    const schemas = p.jsonLdTypes.length ? p.jsonLdTypes.join(", ") : "none";
    console.log(`${icon} ${p.path.padEnd(48)} HTTP ${p.status} | JSON-LD: [${schemas}]`);
    for (const issue of p.issues) {
      console.log(`     ↳ ${issue}`);
    }
  }

  console.log(`\nTechnical summary: ${pageResults.length} pages audited, ${totalIssues} warning(s).`);

  // 2b. Dedicated AEO checks (always shown when --aeo is passed, or in default mode)
  const runAeo = args.aeo || !args.geo;
  let aeoChecks = [];
  if (runAeo) {
    aeoChecks = runAeoChecks(robotsRes.text, llmsRes.text, llmsFullRes.text, pageResults);
    const passedAeo = aeoChecks.filter((c) => c.ok).length;
    console.log("\n── AEO Readiness Checks ──────────────────────────────────");
    for (const c of aeoChecks) {
      console.log(`${c.ok ? "✅" : "⚠️"} ${c.name}`);
      console.log(`     ↳ ${c.detail}`);
    }
    console.log(`AEO summary: ${passedAeo}/${aeoChecks.length} checks passed.`);
  }

  // 3. Optional Gemini AI Studio Audit (SEO/AEO snapshot report)
  let aiReport = "";
  const shouldRunSnapshotAi = !args.noAi && (!args.geo || args.aeo);
  if (!shouldRunSnapshotAi) {
    if (args.noAi) console.log("\nSkipping AI audit (--no-ai passed).");
  } else if (!apiKey) {
    console.log(
      "\nℹ️  No GEMINI_API_KEY found. Add GEMINI_API_KEY=your_key to .env.local to run the free Google AI Studio AEO analysis.",
    );
  } else {
    console.log(`\n🤖 Running AEO/SEO analysis with Google AI Studio (${args.model})...`);
    const snapshot = {
      baseUrl: args.url,
      auditedAt: new Date().toISOString(),
      discoveryFiles: discoveryChecks,
      aeoChecks,
      robotsTxt: robotsRes.text.slice(0, 1500),
      llmsTxt: llmsRes.text.slice(0, 4000),
      pages: pageResults.map((p) => ({
        path: p.path,
        status: p.status,
        title: p.title,
        description: p.description,
        canonical: p.canonical,
        h1s: p.h1s,
        jsonLdTypes: p.jsonLdTypes,
        hasKeyTakeaways: p.hasKeyTakeaways,
        issues: p.issues,
      })),
    };

    try {
      aiReport = await runGeminiAudit(apiKey, args.model, snapshot);
      console.log("\n══════════════════════════════════════════════════════════");
      console.log(aiReport);
      console.log("══════════════════════════════════════════════════════════\n");
    } catch (err) {
      console.error(`\n❌ Gemini API error: ${err.message}`);
    }
  }

  // 3b. GEO Readiness & Live Citation Check
  let geoChecks = [];
  let geoResults = [];
  let geoAiReport = "";
  if (args.geo) {
    geoChecks = runGeoReadinessChecks(rssRes.text, llmsRes.text, llmsFullRes.text, pageResults);
    const passedGeo = geoChecks.filter((c) => c.ok).length;
    console.log("\n── GEO Readiness Checks ──────────────────────────────────");
    for (const c of geoChecks) {
      console.log(`${c.ok ? "✅" : "⚠️"} ${c.name}`);
      console.log(`     ↳ ${c.detail}`);
    }
    console.log(`GEO readiness: ${passedGeo}/${geoChecks.length} checks passed.`);

    if (args.noAi) {
      console.log("\nSkipping AI GEO check (--no-ai passed).");
    } else if (!apiKey) {
      console.log(
        "\nℹ️  No GEMINI_API_KEY found. Add GEMINI_API_KEY=your_key to .env.local to run Gemini GEO checks.",
      );
    } else {
      console.log(`\n🌐 Checking live GEO citations via Google Search Grounding (${args.model})...`);
      const live = await runGeoLiveChecks(apiKey, args.model);
      geoResults = live.results;

      if (live.groundingQuotaBlocked) {
        console.log(
          "ℹ️  Google Search Grounding returned HTTP 429 (requires billed AI Studio tier). Falling back to free-tier Gemini GEO Authority Audit...",
        );
        try {
          geoAiReport = await runGeminiGeoAudit(apiKey, args.model, {
            baseUrl: args.url,
            geoChecks,
            llmsTxt: llmsRes.text.slice(0, 3500),
            blogPages: pageResults
              .filter((p) => p.path.startsWith("/blog/"))
              .map((p) => ({
                path: p.path,
                title: p.title,
                description: p.description,
                hasTable: p.hasTable,
                hasKeyTakeaways: p.hasKeyTakeaways,
              })),
          });
          console.log("\n══════════════════════════════════════════════════════════");
          console.log(geoAiReport);
          console.log("══════════════════════════════════════════════════════════\n");
        } catch (err) {
          console.error(`❌ Gemini GEO audit error: ${err.message}`);
        }
      } else {
        let mentionedCount = 0;
        let citedCount = 0;
        console.log("\n── Live GEO Citation Results ─────────────────────────────");
        for (const r of geoResults) {
          if (r.error) {
            console.log(`❌ "${r.query}" -> Error: ${r.error}`);
            continue;
          }
          if (r.mentioned) mentionedCount++;
          if (r.citedDomain || r.citedGitHub) citedCount++;
          const icon = r.citedDomain ? "✅" : r.mentioned || r.citedGitHub ? "🟡" : "⚪";
          const badges = [
            r.mentioned ? "Mentioned" : "Not mentioned",
            r.citedDomain
              ? "soufianehamdach.me cited"
              : r.citedGitHub
                ? "GitHub cited"
                : "No site citation yet",
          ].join(" | ");
          console.log(`${icon} "${r.query}"`);
          console.log(`     ↳ ${badges}`);
          if (r.sources.length > 0) {
            console.log(`     ↳ Sources: ${r.sources.map((s) => s.title || s.uri).join(", ")}`);
          }
        }
        console.log(
          `\nGEO summary: Mentioned in ${mentionedCount}/${geoResults.length} queries, cited in ${citedCount}/${geoResults.length} queries.`,
        );
      }
    }
  }

  // 4. Save Markdown report to .aeo-reports/
  const reportDir = path.resolve(process.cwd(), ".aeo-reports");
  fs.mkdirSync(reportDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const modeTag = args.aeo && args.geo ? "aeo-geo" : args.geo ? "geo" : args.aeo ? "aeo" : "audit";
  const reportPath = path.join(reportDir, `${modeTag}-${stamp}.md`);

  const md = [
    `# SEO / AEO / GEO Audit Report — ${args.url}`,
    ``,
    `- **Date:** ${new Date().toISOString()}`,
    `- **Mode:** ${modeTag}`,
    `- **Pages Audited:** ${pageResults.length}`,
    `- **Technical Warnings:** ${totalIssues}`,
    ``,
    `## Discovery Files`,
    ...discoveryChecks.map(
      (d) =>
        `- \`${d.name}\`: HTTP ${d.status} (${d.bytes} bytes)${d.leaks.length ? ` — **LEAK: ${d.leaks.join(", ")}**` : ""}`,
    ),
    ``,
    aeoChecks.length
      ? [
          `## AEO Readiness Checks`,
          ...aeoChecks.map((c) => `- ${c.ok ? "✅" : "⚠️"} **${c.name}**: ${c.detail}`),
          ``,
        ].join("\n")
      : "",
    `## Page Technical Checks`,
    `| Route | Status | JSON-LD | Warnings |`,
    `| --- | --- | --- | --- |`,
    ...pageResults.map(
      (p) =>
        `| \`${p.path}\` | ${p.status} | ${p.jsonLdTypes.join(", ") || "none"} | ${p.issues.join("; ") || "None"} |`,
    ),
    ``,
    geoChecks.length
      ? [
          `## GEO Readiness Checks`,
          ...geoChecks.map((c) => `- ${c.ok ? "✅" : "⚠️"} **${c.name}**: ${c.detail}`),
          ``,
        ].join("\n")
      : "",
    geoResults.length
      ? [
          `## Live GEO Citation Results (Google Search Grounding — ${args.model})`,
          `| Query | Mentioned | Cited | Top Grounding Sources |`,
          `| --- | --- | --- | --- |`,
          ...geoResults.map((r) =>
            r.error
              ? `| ${r.query} | Error | - | ${r.error} |`
              : `| ${r.query} | ${r.mentioned ? "✅ Yes" : "No"} | ${r.citedDomain ? "✅ soufianehamdach.me" : r.citedGitHub ? "🟡 GitHub" : "No"} | ${r.sources.map((s) => s.title || s.uri).join(", ") || "None"} |`,
          ),
          ``,
        ].join("\n")
      : "",
    geoAiReport ? `## Gemini AI Studio GEO Authority Audit (${args.model})\n\n${geoAiReport}\n` : "",
    aiReport ? `## Gemini AI Studio AEO/SEO Analysis (${args.model})\n\n${aiReport}\n` : "",
  ]
    .filter(Boolean)
    .join("\n");

  fs.writeFileSync(reportPath, md, "utf8");
  console.log(`📄 Report saved to: ${path.relative(process.cwd(), reportPath)}\n`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
