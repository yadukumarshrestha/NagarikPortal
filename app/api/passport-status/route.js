import { createHash } from "node:crypto";

const upstreamUrl = "https://nepalpassport.gov.np/api/status";
const RATE_LIMIT_WINDOW_SECONDS = 60;
const RATE_LIMIT_MAX = 8;

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(data, status = 200, extraHeaders = {}) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store, max-age=0",
      Pragma: "no-cache",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders,
    },
  });
}

function audit(event, ipHash, status) {
  // Never log the applicant's Reference Number or upstream response.
  console.info("[passport-status-audit]", JSON.stringify({
    event,
    ipHash,
    status,
    at: new Date().toISOString(),
  }));
}

function getClientIp(request) {
  const forwarded = request.headers.get("x-vercel-forwarded-for");
  const real = request.headers.get("x-real-ip");
  return (forwarded || real || "").split(",")[0].trim();
}

function hashIp(ip) {
  return createHash("sha256")
    .update(`${process.env.AUDIT_HASH_SECRET || "nagarikportal"}:${ip}`)
    .digest("hex")
    .slice(0, 24);
}

async function takeRateLimit(ipHash) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  // Fail closed: do not silently fall back to per-instance memory limits.
  if (!url || !token) return { configured: false };

  const script = "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end; return {n,redis.call('TTL',KEYS[1])}";
  const endpoint = `${url.replace(/\/$/, "")}/eval/${encodeURIComponent(script)}/1/passport-status:${ipHash}/${RATE_LIMIT_WINDOW_SECONDS}`;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
    signal: AbortSignal.timeout(3000),
  });
  if (!response.ok) throw new Error("Rate limiter unavailable");
  const payload = await response.json();
  const count = Number(payload?.result?.[0]);
  const ttl = Number(payload?.result?.[1]);
  if (!Number.isFinite(count) || !Number.isFinite(ttl)) {
    throw new Error("Invalid rate limiter response");
  }
  return { configured: true, allowed: count <= RATE_LIMIT_MAX, retryAfter: Math.max(1, ttl) };
}

function safeString(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request) {
  const origin = request.headers.get("origin");
  const requestOrigin = new URL(request.url).origin;
  const fetchSite = request.headers.get("sec-fetch-site");
  if (origin !== requestOrigin || (fetchSite && fetchSite !== "same-origin")) {
    return json({ ok: false, error: "This request could not be verified. Please reload the page and try again." }, 403);
  }

  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return json({ ok: false, error: "A JSON request is required." }, 415);
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 2048) {
    return json({ ok: false, error: "Request is too large." }, 413);
  }

  const clientIp = getClientIp(request);
  if (!clientIp) {
    return json({ ok: false, error: "Unable to verify this request. Please try again." }, 403);
  }
  const ipHash = hashIp(clientIp);

  let limit;
  try {
    limit = await takeRateLimit(ipHash);
  } catch {
    audit("rate_limiter_unavailable", ipHash, 503);
    return json({ ok: false, error: "Status checking is temporarily unavailable. Please try again later." }, 503);
  }
  if (!limit.configured) {
    audit("rate_limiter_not_configured", ipHash, 503);
    return json({ ok: false, error: "Status checking is temporarily unavailable. Please try again later." }, 503);
  }
  if (!limit.allowed) {
    audit("rate_limited", ipHash, 429);
    return json(
      { ok: false, error: "Too many status checks. Please try again shortly." },
      429,
      { "Retry-After": String(limit.retryAfter) }
    );
  }

  let body;
  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > 2048) {
      audit("request_too_large", ipHash, 413);
      return json({ ok: false, error: "Request is too large." }, 413);
    }
    body = JSON.parse(rawBody);
  } catch {
    audit("invalid_json", ipHash, 400);
    return json({ ok: false, error: "Please submit a valid request." }, 400);
  }

  if (body?.consent !== true) {
    audit("consent_missing", ipHash, 400);
    return json({ ok: false, error: "Please confirm that you are authorized to use this Reference Number." }, 400);
  }

  const referenceId = typeof body?.referenceId === "string" ? body.referenceId.trim() : "";
  if (!/^[a-zA-Z0-9-]{5,50}$/.test(referenceId)) {
    audit("invalid_reference_format", ipHash, 400);
    return json({ ok: false, error: "Enter a valid passport Reference Number." }, 400);
  }

  try {
    const upstream = await fetch(upstreamUrl, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ referenceId }),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    const responseText = await upstream.text();
    let payload = null;
    try { payload = responseText ? JSON.parse(responseText) : null; } catch { payload = null; }

    if (!upstream.ok) {
      const status = upstream.status === 404 ? 404 : upstream.status === 429 ? 503 : 502;
      audit("upstream_error", ipHash, status);
      const message = upstream.status === 404
        ? "No status record was returned. Check the Reference Number or use the official Department status page."
        : upstream.status === 429
          ? "The Department is receiving many requests. Please try again shortly."
          : "The Department status service is temporarily unavailable. Please try again later.";
      return json({ ok: false, error: message }, status);
    }

    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      audit("invalid_upstream_response", ipHash, 502);
      return json({ ok: false, error: "The Department returned an unreadable status response." }, 502);
    }

    const data = {
      status: safeString(payload.status, 100),
      date: safeString(payload.date, 40),
      message: safeString(payload.message, 2000),
      last_status: safeString(payload.last_status, 2000),
    };
    if (!data.status && !data.message && !data.last_status) {
      audit("empty_upstream_response", ipHash, 502);
      return json({ ok: false, error: "The Department did not return a passport status." }, 502);
    }

    audit("lookup_success", ipHash, 200);
    return json({ ok: true, data });
  } catch (error) {
    const timedOut = error?.name === "TimeoutError" || error?.name === "AbortError";
    const status = timedOut ? 504 : 502;
    audit("upstream_request_failed", ipHash, status);
    return json({
      ok: false,
      error: timedOut
        ? "The status request timed out. Please try again."
        : "Could not connect to the Department status service. Please try again later.",
    }, status);
  }
}
