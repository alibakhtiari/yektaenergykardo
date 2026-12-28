import type { APIRoute } from "astro";
import { sharedCompany } from "../i18n/content";

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL(sharedCompany.url);
  const sitemapUrl = new URL("/sitemap-index.xml", base).toString();
  const body = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /webmail",
    "Disallow: /api/",
    "",
    "User-agent: GPTBot",
    "Allow: /",
    "Disallow: /webmail",
    "Disallow: /api/",
    "",
    "User-agent: OAI-SearchBot",
    "Allow: /",
    "Disallow: /webmail",
    "Disallow: /api/",
    "",
    "User-agent: ClaudeBot",
    "Allow: /",
    "Disallow: /webmail",
    "Disallow: /api/",
    "",
    "User-agent: PerplexityBot",
    "Allow: /",
    "Disallow: /webmail",
    "Disallow: /api/",
    "",
    `Sitemap: ${sitemapUrl}`,
    "",
  ].join("\n");

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
