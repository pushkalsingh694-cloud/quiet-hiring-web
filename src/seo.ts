import type { Metadata } from "next";

const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const base = process.env.SITE_URL || (domain && "https://" + domain);
export const origin = base ? new URL(base).origin : undefined;

export const paths = [
  "/", "/about", "/contact", "/companies", "/privacy-policy", "/terms-and-conditions",
] as const;

export function pageMetadata(
  path: (typeof paths)[number],
  label: string,
  description: string,
): Metadata {
  const siteName = "Quiet Hiring";
  const title = label.includes(siteName) ? label : label + " | " + siteName;
  const url = origin && origin + path;
  const images = origin ? [origin + "/images/logo.jpg"] : undefined;
  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: { type: "website", siteName, title, description, url, images, locale: "en_IN" },
    twitter: { card: "summary", title, description, images },
  };
}
