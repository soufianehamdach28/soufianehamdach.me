interface KVNamespaceLike {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
}

interface Env {
  TURNSTILE_SECRET_KEY: string;
  CONTACT_EMAIL: string;
  GTM_ID: string;
  ALLOWED_ORIGINS: string;
  ALLOWED_HOSTNAMES: string;
  ARTICLE_VIEWS?: KVNamespaceLike;
}

interface SiteverifyResponse {
  success: boolean;
  hostname?: string;
  "error-codes"?: string[];
}

const SLUG_RE = /^[a-z0-9-]{1,100}$/;

function getCorsHeaders(origin: string | null, allowedOrigins: string[]) {
  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Cache-Control": "no-store",
    Vary: "Origin",
  };

  if (origin && allowedOrigins.includes(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }

  return headers;
}

function jsonResponse(
  body: unknown,
  status: number,
  corsHeaders: Record<string, string>
) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...corsHeaders,
    },
  });
}

async function handleViews(
  request: Request,
  url: URL,
  env: Env,
  origin: string | null,
  allowedOrigins: string[],
  corsHeaders: Record<string, string>
): Promise<Response> {
  if (!env.ARTICLE_VIEWS) {
    return jsonResponse({ views: 0, configured: false }, 200, corsHeaders);
  }

  // Batch read: GET /views?slugs=a,b,c
  if (request.method === "GET" && (url.pathname === "/views" || url.pathname === "/views/")) {
    const raw = url.searchParams.get("slugs") || "";
    const slugs = raw
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter((s) => SLUG_RE.test(s))
      .slice(0, 30);

    const entries = await Promise.all(
      slugs.map(async (slug) => {
        const val = await env.ARTICLE_VIEWS!.get(`views:${slug}`);
        return [slug, Number.parseInt(val || "0", 10) || 0] as const;
      })
    );

    return jsonResponse({ views: Object.fromEntries(entries) }, 200, corsHeaders);
  }

  // Single article: GET or POST /views/:slug
  const slug = url.pathname.replace(/^\/views\//, "").trim().toLowerCase();
  if (!SLUG_RE.test(slug)) {
    return jsonResponse({ error: "Invalid article slug" }, 400, corsHeaders);
  }

  const key = `views:${slug}`;
  const current = Number.parseInt((await env.ARTICLE_VIEWS.get(key)) || "0", 10) || 0;

  if (request.method === "GET") {
    return jsonResponse({ slug, views: current }, 200, corsHeaders);
  }

  if (request.method === "POST") {
    if (origin && !allowedOrigins.includes(origin)) {
      return jsonResponse({ error: "Origin not allowed" }, 403, corsHeaders);
    }
    const next = current + 1;
    await env.ARTICLE_VIEWS.put(key, String(next));
    return jsonResponse({ slug, views: next }, 200, corsHeaders);
  }

  return jsonResponse({ error: "Method not allowed" }, 405, corsHeaders);
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const allowedOrigins = (env.ALLOWED_ORIGINS || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const allowedHostnames = (env.ALLOWED_HOSTNAMES || "")
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);

    const origin = request.headers.get("Origin");
    const corsHeaders = getCorsHeaders(origin, allowedOrigins);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    const url = new URL(request.url);

    if (url.pathname === "/views" || url.pathname.startsWith("/views/")) {
      return handleViews(request, url, env, origin, allowedOrigins, corsHeaders);
    }

    if (request.method !== "POST" || (url.pathname !== "/" && url.pathname !== "/verify")) {
      return jsonResponse({ verified: false, error: "Not found" }, 404, corsHeaders);
    }

    if (origin && !allowedOrigins.includes(origin)) {
      return jsonResponse({ verified: false, error: "Origin not allowed" }, 403, corsHeaders);
    }

    if (!env.TURNSTILE_SECRET_KEY) {
      return jsonResponse(
        { verified: false, error: "Server not configured" },
        500,
        corsHeaders
      );
    }

    let token = "";
    try {
      const payload = (await request.json()) as { token?: unknown };
      if (typeof payload.token === "string") {
        token = payload.token.trim();
      }
    } catch {
      return jsonResponse({ verified: false, error: "Invalid JSON body" }, 400, corsHeaders);
    }

    if (!token || token.length > 2048) {
      return jsonResponse({ verified: false, error: "Missing Turnstile token" }, 400, corsHeaders);
    }

    const formData = new FormData();
    formData.append("secret", env.TURNSTILE_SECRET_KEY);
    formData.append("response", token);

    const clientIp = request.headers.get("CF-Connecting-IP");
    if (clientIp) {
      formData.append("remoteip", clientIp);
    }

    const verifyRes = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: formData,
      }
    );

    const outcome = (await verifyRes.json()) as SiteverifyResponse;
    const hostname = outcome.hostname?.toLowerCase() ?? "";

    if (!outcome.success) {
      return jsonResponse(
        {
          verified: false,
          error: "Turnstile verification failed",
          codes: outcome["error-codes"] ?? [],
        },
        403,
        corsHeaders
      );
    }

    if (allowedHostnames.length > 0 && hostname && !allowedHostnames.includes(hostname)) {
      return jsonResponse(
        { verified: false, error: "Hostname mismatch" },
        403,
        corsHeaders
      );
    }

    return jsonResponse(
      {
        verified: true,
        email: env.CONTACT_EMAIL || "",
        gtmId: env.GTM_ID || "",
      },
      200,
      corsHeaders
    );
  },
};

export default worker;
