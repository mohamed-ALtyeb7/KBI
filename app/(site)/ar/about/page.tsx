import { publicMetadata } from "@/lib/seo-metadata"
import type { Metadata } from "next"

export const metadata: Metadata = publicMetadata("من نحن | KBI Services لصيانة الأجهزة في الإمارات", "تعرّف على KBI Services وخدمات صيانة الأجهزة والدعم التقني الميداني للمنازل والشركات في جميع إمارات الدولة.", "/ar/about", "/about")

export { default } from "../../about/page"
