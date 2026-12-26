const upstreamUrl = "https://nepalpassport.gov.np/api/status";
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 12;
const requestsByIp = new Map();

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(data, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store, max-age=0",
      Pragma: "no-cache",
    },
  });
}

function takeRateLimit(ip) {
  const now = Date.now();
  const current = requestsByIp.get(ip);

  if (!current || now >= current.resetAt) {
    requestsByIp.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, retryAfter: 0 };
  }

  if (current.count >= RATE_LIMIT_MAX) {
    return {
      allowed: false,
      retryAfter: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.count += 1;
  return { allowed: true, retryAfter: 0 };
}

function safeString(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request) {
  const forwardedIp =
    request.headers.get("x-vercel-forwarded-for") ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const clientIp = forwardedIp.split(",")[0].trim() || "unknown";
  const limit = takeRateLimit(clientIp);

  if (!limit.allowed) {
    return json(
      { ok: false, error: "Too many status checks. Please try again in a minute." },
      429
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Please submit a valid JSON request." }, 400);
  }

  const referenceId =
    typeof body?.referenceId === "string" ? body.referenceId.trim() : "";

  if (!/^[a-zA-Z0-9-]{5,50}$/.test(referenceId)) {
    return json(
      { ok: false, error: "Enter a valid passport Reference Number." },
      400
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12_000);

  try {
    const upstream = await fetch(upstreamUrl, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ referenceId }),
      cache: "no-store",
      signal: controller.signal,
    });

    const responseText = await upstream.text();
    let payload = null;

    try {
      payload = responseText ? JSON.parse(responseText) : null;
    } catch {
      payload = null;
    }

    if (!upstream.ok) {
      if (upstream.status === 404) {
        return json(
          {
            ok: false,
            error:
              "No status record was returned. Check the Reference Number or use the official Department status page.",
          },
          404
        );
      }

      if (upstream.status === 429) {
        return json(
          { ok: false, error: "The Department is receiving many requests. Please try again shortly." },
          503
        );
      }

      return json(
        {
          ok: false,
          error: "The Department status service is temporarily unavailable. Please try again later.",
        },
        502
      );
    }

    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return json(
        { ok: false, error: "The Department returned an unreadable status response." },
        502
      );
    }

    const result = {
      status: safeString(payload.status, 100),
      date: safeString(payload.date, 40),
      message: safeString(payload.message, 2000),
      last_status: safeString(payload.last_status, 2000),
    };

    if (!result.status && !result.message && !result.last_status) {
      return json(
        { ok: false, error: "The Department did not return a passport status." },
        502
      );
    }

    return json({ ok: true, data: result });
  } catch (error) {
    const timedOut = error?.name === "AbortError";
    return json(
      {
        ok: false,
        error: timedOut
          ? "The status request timed out. Please try again."
          : "Could not connect to the Department status service. Please try again later.",
      },
      timedOut ? 504 : 502
    );
  } finally {
    clearTimeout(timeout);

    // Keep the lightweight in-memory rate-limit table bounded.
    if (requestsByIp.size > 1000) {
      const now = Date.now();
      for (const [ip, entry] of requestsByIp) {
        if (now >= entry.resetAt) requestsByIp.delete(ip);
      }
    }
  }
}
