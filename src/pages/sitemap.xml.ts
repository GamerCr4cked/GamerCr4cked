import type { APIRoute } from "astro";

const pages = ["/", "/about/", "/projects/", "/skills/", "/contact/"];

export const GET: APIRoute = ({ site }) => {
  if (!site) return new Response("Site URL is not configured", { status: 500 });

  const urls = pages.map((path) => {
    const location = new URL(path, site).toString();
    return "  <url><loc>" + location + "</loc></url>";
  }).join("\n");

  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls + "\n</urlset>";

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
