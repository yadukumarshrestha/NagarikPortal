import { getIndexNowKeyResponse } from "next-advanced-sitemap";

export function GET() {
  const key = (process.env.INDEXNOW_KEY || "").trim();
  if (!key) {
    return new Response("IndexNow key is not configured.", { status: 404 });
  }
  return getIndexNowKeyResponse(key);
}
