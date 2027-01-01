"use client"

import Link from "next/link"
import type { ComponentProps } from "react"
import { useLanguage } from "@/components/language-provider"

/** Only public routes with genuine Arabic counterparts are localized. */
export function LocalizedLink({ href, ...props }: ComponentProps<typeof Link>) {
  const { lang } = useLanguage()
  if (lang === "ar" && typeof href === "string" && /^\/(?:$|\?|(?:services|locations)(?:\/|\?|$)|(?:about|contact|corporate|book|track)(?:\?|$))/.test(href)) {
    href = `/ar${href === "/" ? "" : href}`
  }
  return <Link href={href} {...props} />
}
