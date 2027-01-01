import { publicMetadata } from "@/lib/seo-metadata"
import type { Metadata } from "next"

export const metadata: Metadata = publicMetadata("صيانة الأجهزة والدعم التقني في جميع أنحاء الإمارات | KBI Services", "خدمات صيانة ميدانية للهواتف واللابتوب والطابعات والتلفزيونات وكاميرات المراقبة ودعم تقنية المعلومات في جميع إمارات الدولة.", "/ar", "/")

// Keep the Arabic SEO URL while rendering the shared, language-switchable page.
export { default } from "../page"
