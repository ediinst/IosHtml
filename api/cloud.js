const SUPABASE_URL = "https://lwzydideaahmhjhopbnr.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx3enlkaWRlYWFobWhqaG9wYm5yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcwMDQ0MzYsImV4cCI6MjExMjU4MDQzNn0.FcpO9_X37sP8NWwAtyP0DWgpGWIqkjFMRDube-w_-To";
const FUNCTION_URL = SUPABASE_URL + "/functions/v1/ioshtml-cloud";
const ALLOWED_ORIGINS = new Set([
  "https://edin-ioshtml.vercel.app",
  "https://edin-ioshtml-git-feat-cloud-project-storage-py4c24fgpg-8471.vercel.app",
  "https://edin-ioshtml-2pimd3brk-py4c24fgpg-8471.vercel.app"
]);

export default async function handler(req, res) {
  const origin = req.headers.origin || "";
  if (!ALLOWED_ORIGINS.has(origin)) {
    res.status(403).json({ error: "origin_not_allowed" });
    return;
  }
  res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Vary", "Origin");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Access-Control-Allow-Headers", "content-type");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }
  if (req.method !== "POST") {
    res.status(405).json({ error: "method_not_allowed" });
    return;
  }
  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch {
      res.status(400).json({ error: "invalid_json" });
      return;
    }
  }
  if (!body || typeof body !== "object" || typeof body.password !== "string") {
    res.status(400).json({ error: "invalid_request" });
    return;
  }
  try {
    const upstream = await fetch(FUNCTION_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": SUPABASE_ANON_KEY,
        "Authorization": "Bearer " + SUPABASE_ANON_KEY,
        "Origin": "https://edin-ioshtml.vercel.app"
      },
      body: JSON.stringify(body),
      cache: "no-store"
    });
    const responseText = await upstream.text();
    res.status(upstream.status);
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.send(responseText);
  } catch {
    res.status(502).json({ error: "cloud_backend_unavailable" });
  }
}
