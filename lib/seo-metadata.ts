import type { Metadata } from "next"

export const SITE_URL = "https://kbi.services"
const brandTitle = (title: string) => /KBI Services/.test(title) ? title : `${title} | KBI Services`

/** Complete social metadata explicitly: Next.js replaces nested metadata objects. */
export function publicMetadata(title: string, description: string, path: string, translatedPath?: string): Metadata {
  const isArabic = path === "/ar" || path.startsWith("/ar/")
  const en = isArabic ? translatedPath : path
  const ar = isArabic ? path : translatedPath
  const fullTitle = brandTitle(title)
  return {
    title: { absolute: fullTitle },
    description,
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    alternates: {
      canonical: path,
      ...(en && ar ? { languages: { en, ar, "x-default": en } } : {}),
    },
    openGraph: {
      title: fullTitle, description, url: `${SITE_URL}${path === "/" ? "" : path}`,
      siteName: "KBI Services", type: "website", locale: isArabic ? "ar_AE" : "en_AE",
      ...(translatedPath ? { alternateLocale: [isArabic ? "en_AE" : "ar_AE"] } : {}),
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "KBI Services" }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/opengraph-image"] },
  }
}
