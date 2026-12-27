#!/usr/bin/env node
/**
 * Local SEO & AEO Audit Script for soufianehamdach.me
 * Powered by free Google AI Studio (Gemini) API + deterministic technical checks.
 *
 * Usage:
 *   bun run seo:audit
 *   bun run seo:audit -- --url=http://localhost:3000
 *   bun run seo:audit -- --no-ai
 *   bun run seo:audit -- --model=gemini-3.5-flash-lite
 */

import fs from "node:fs";
import path from "node:path";

const DEFAULT_BASE_URL = "https://soufianehamdach.me";
const DEFAULT_MODEL = "gemini-3.5-flash-lite";

function parseArgs(argv) {
  const args = {
    url: DEFAULT_BASE_URL,
    model: DEFAULT_MODEL,
    noAi: false,
  };
  for (const raw of argv) {
    if (raw.startsWith("--url=")) {
      args.url = raw.slice("--url=".length).replace(/\/+$/, "");
    } else if (raw.startsWith("--model=")) {
      args.model = raw.slice("--model=".length);
    } else if (raw === "--no-ai") {
      args.noAi = true;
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
    jsonLdTypes: jsonLd.map((s) => (Array.isArray(s.type) ? s.type.join("+") : s.type)),
    issues,
  };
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

  // 3. Optional Gemini AI Studio AEO Audit
  let aiReport = "";
  if (args.noAi) {
    console.log("\nSkipping AI audit (--no-ai passed).");
  } else if (!apiKey) {
    console.log(
      "\nℹ️  No GEMINI_API_KEY found. Add GEMINI_API_KEY=your_key to .env.local to run the free Google AI Studio AEO analysis.",
    );
  } else {
    console.log(`\n🤖 Running AEO analysis with Google AI Studio (${args.model})...`);
    const snapshot = {
      baseUrl: args.url,
      auditedAt: new Date().toISOString(),
      discoveryFiles: discoveryChecks,
      robotsTxt: robotsRes.text.slice(0, 1500),
      llmsTxt: llmsRes.text.slice(0, 3500),
      pages: pageResults.map((p) => ({
        path: p.path,
        status: p.status,
        title: p.title,
        description: p.description,
        canonical: p.canonical,
        h1s: p.h1s,
        jsonLdTypes: p.jsonLdTypes,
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

  // 4. Save Markdown report to .aeo-reports/
  const reportDir = path.resolve(process.cwd(), ".aeo-reports");
  fs.mkdirSync(reportDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const reportPath = path.join(reportDir, `audit-${stamp}.md`);

  const md = [
    `# SEO & AEO Audit Report — ${args.url}`,
    ``,
    `- **Date:** ${new Date().toISOString()}`,
    `- **Pages Audited:** ${pageResults.length}`,
    `- **Technical Warnings:** ${totalIssues}`,
    ``,
    `## Discovery Files`,
    ...discoveryChecks.map(
      (d) =>
        `- \`${d.name}\`: HTTP ${d.status} (${d.bytes} bytes)${d.leaks.length ? ` — **LEAK: ${d.leaks.join(", ")}**` : ""}`,
    ),
    ``,
    `## Page Technical Checks`,
    `| Route | Status | JSON-LD | Warnings |`,
    `| --- | --- | --- | --- |`,
    ...pageResults.map(
      (p) =>
        `| \`${p.path}\` | ${p.status} | ${p.jsonLdTypes.join(", ") || "none"} | ${p.issues.join("; ") || "None"} |`,
    ),
    ``,
    aiReport ? `## Gemini AI Studio AEO Analysis (${args.model})\n\n${aiReport}\n` : "",
  ].join("\n");

  fs.writeFileSync(reportPath, md, "utf8");
  console.log(`📄 Report saved to: ${path.relative(process.cwd(), reportPath)}\n`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
