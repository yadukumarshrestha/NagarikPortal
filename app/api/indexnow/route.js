import crypto from "node:crypto";
import { site } from "@/lib/site";
import { getAllBilingualUrls } from "@/lib/sitemaps";

function isValidSecret(provided, expected) {
  if (!provided || !expected) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function POST(request) {
  const key = (process.env.INDEXNOW_KEY || "").trim();
  if (!key) {
    return Response.json(
      { ok: false, error: "INDEXNOW_KEY environment variable is not configured." },
      { status: 503 }
    );
  }

  const authHeader = request.headers.get("authorization") || "";
  const bearer = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  const headerKey = (request.headers.get("x-indexnow-key") || "").trim();

  if (!isValidSecret(bearer || headerKey, key)) {
    return Response.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  let customUrls = null;
  try {
    const body = await request.json();
    if (Array.isArray(body?.urls) && body.urls.length > 0) {
      customUrls = body.urls.filter(
        (u) => typeof u === "string" && u.startsWith(site.url)
      );
    }
  } catch {
    // Empty body submits all canonical bilingual URLs
  }

  const urlList = customUrls && customUrls.length > 0 ? customUrls : getAllBilingualUrls();
  const host = new URL(site.url).host;

  const payload = {
    host,
    key,
    keyLocation: `${site.url}/indexnow-key.txt`,
    urlList,
  };

  const upstream = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  if (!upstream.ok && upstream.status !== 202) {
    const text = await upstream.text();
    return Response.json(
      { ok: false, status: upstream.status, detail: text.slice(0, 300) },
      { status: 502 }
    );
  }

  return Response.json({
    ok: true,
    submitted: urlList.length,
    status: upstream.status,
  });
}
