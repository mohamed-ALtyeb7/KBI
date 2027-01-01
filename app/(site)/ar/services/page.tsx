import { publicMetadata } from "@/lib/seo-metadata"
import type { Metadata } from "next"

export const metadata: Metadata = publicMetadata("خدمات صيانة الأجهزة والدعم التقني في الإمارات", "تعرّف على خدمات KBI لصيانة الهواتف واللابتوب والطابعات والتلفزيونات وأجهزة الألعاب وتركيب CCTV والشبكات ودعم الشركات في الإمارات.", "/ar/services", "/services")

export { default } from "../../services/page"
