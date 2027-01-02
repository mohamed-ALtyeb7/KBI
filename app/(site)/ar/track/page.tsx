import { publicMetadata } from "@/lib/seo-metadata"
import type { Metadata } from "next"

export const metadata: Metadata = publicMetadata("تتبع طلب الصيانة | KBI Services", "تابع حالة طلب الصيانة أو موعد الفني لدى KBI Services بأمان باستخدام بيانات الطلب.", "/ar/track", "/track")

export { default } from "../../track/page"
