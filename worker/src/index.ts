interface Env {
  TURNSTILE_SECRET_KEY: string;
  CONTACT_EMAIL: string;
  GTM_ID: string;
  ALLOWED_ORIGINS: string;
  ALLOWED_HOSTNAMES: string;
}

interface SiteverifyResponse {
  success: boolean;
  hostname?: string;
  "error-codes"?: string[];
}

function getCorsHeaders(origin: string | null, allowedOrigins: string[]) {
  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": "POST, OPTIONS",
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
