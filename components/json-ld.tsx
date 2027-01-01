import { SERVICES_SEO_DATA } from "@/lib/services-seo-data"
import type { SiteContact } from "@/lib/site-contact"

const serializeJsonLd = (value: unknown) =>
  JSON.stringify(value).replace(/</g, "\\u003c")

export function JsonLd({ contact }: { contact: SiteContact }) {
  const socialProfiles = [
    contact.socialLinks.instagram,
    contact.socialLinks.facebook,
    contact.socialLinks.tiktok,
  ].filter(Boolean)

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://kbi.services/#organization",
    name: "KBI Services",
    legalName: "KBI GLOBAL TECHNOLOGIES",
    url: "https://kbi.services",
    logo: "https://kbi.services/apple-touch-icon.png",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: contact.phone,
      contactType: "customer support",
      areaServed: "AE",
      availableLanguage: ["en", "ar"],
    },
    sameAs: socialProfiles,
  }

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://kbi.services/#business",
    name: "KBI Services",
    legalName: "KBI GLOBAL TECHNOLOGIES",
    image: "https://kbi.services/opengraph-image",
    url: "https://kbi.services/",
    parentOrganization: {
      "@id": "https://kbi.services/#organization",
    },
    telephone: contact.phone,
    email: contact.email,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "08:00",
        closes: "22:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Friday",
        opens: "14:00",
        closes: "22:00",
      },
    ],
    areaServed: ["Abu Dhabi", "Dubai", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah", "Umm Al Quwain"].map((name) => ({
      "@type": "AdministrativeArea",
      name,
    })),
    priceRange: "Quote provided before repair",
    sameAs: socialProfiles,
  }

  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "On-Site Device Repair & IT Services Across the UAE",
    serviceType: "Electronic repair and technical support",
    provider: { "@id": "https://kbi.services/#organization" },
    areaServed: {
      "@type": "Country",
      name: "United Arab Emirates",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "On-Site Device Repair & IT Services",
      itemListElement: SERVICES_SEO_DATA.map((service) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: service.name, url: `https://kbi.services/services/${service.slug}`, provider: { "@id": "https://kbi.services/#organization" } },
      })),
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(businessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(servicesSchema) }}
      />
    </>
  )
}
