import { publicMetadata } from "@/lib/seo-metadata"
import type { Metadata } from "next"

export const metadata: Metadata = publicMetadata("تواصل مع KBI Services | صيانة ودعم تقني في الإمارات", "تواصل مع KBI Services لحجز صيانة أجهزة أو دعم تقني ميداني في أبوظبي ودبي والشارقة وعجمان ورأس الخيمة والفجيرة وأم القيوين.", "/ar/contact", "/contact")

export { default } from "../../contact/page"
