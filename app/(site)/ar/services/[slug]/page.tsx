import { publicMetadata } from "@/lib/seo-metadata"
import { SERVICE_SEARCH_METADATA } from "@/lib/service-search-metadata"
import { SERVICE_FAQ } from "@/lib/service-faq"
import type { Metadata } from "next"
import { notFound, permanentRedirect } from "next/navigation"
import { ServiceSeoContent } from "@/components/service-seo-content"
import { ARABIC_SERVICE_REQUESTS } from "@/lib/services-seo-ar"
import { getAllServiceSlugs, getLegacySlugRedirect, getServiceBySlug } from "@/lib/services-seo-data"

interface Props {
  params: Promise<{ slug: string }>
}

const SITE_URL = "https://kbi.services"

export const revalidate = 86400

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const legacyDestination = getLegacySlugRedirect(slug)
  if (legacyDestination) permanentRedirect(`/ar/services/${legacyDestination}`)
  const service = getServiceBySlug(slug)
  if (!service) return {}

  const [title, description] = SERVICE_SEARCH_METADATA[service.slug].ar
  return publicMetadata(title, description, `/ar/services/${service.slug}`, `/services/${service.slug}`)
}

export default async function ArabicServicePage({ params }: Props) {
  const { slug } = await params
  const legacyDestination = getLegacySlugRedirect(slug)
  if (legacyDestination) permanentRedirect(`/ar/services/${legacyDestination}`)
  const service = getServiceBySlug(slug)
  if (!service) notFound()

  const canonicalUrl = `${SITE_URL}/ar/services/${service.slug}`
  const faqItems = SERVICE_FAQ.ar
  const structuredData = [
    {
      "@context": "https://schema.org", "@type": "Service", "@id": `${canonicalUrl}#service`,
      name: service.arabic.name, serviceType: service.arabic.name, url: canonicalUrl,
      description: service.arabic.description,
      provider: { "@id": `${SITE_URL}/#organization` }, areaServed: { "@type": "Country", name: "الإمارات العربية المتحدة" },
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${SITE_URL}/ar` },
        { "@type": "ListItem", position: 2, name: "الخدمات", item: `${SITE_URL}/ar/services` },
        { "@type": "ListItem", position: 3, name: service.arabic.name, item: canonicalUrl },
      ],
    },
    {
      "@context": "https://schema.org", "@type": "FAQPage", inLanguage: "ar-AE",
      mainEntity: faqItems.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
    },
  ]
  const relatedServices = service.relatedServices.map((related) => ({
    slug: related.slug,
    nameEn: related.name,
    nameAr: getServiceBySlug(related.slug)?.arabic.name ?? related.name,
  }))

  return (
    <ServiceSeoContent
      service={service}
      relatedServices={relatedServices}
      arabicRequests={ARABIC_SERVICE_REQUESTS[service.slug] ?? []}
      schemaJson={JSON.stringify(structuredData).replace(/</g, "\\u003c")}
    />
  )
}
