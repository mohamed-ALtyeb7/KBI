import { publicMetadata } from "@/lib/seo-metadata"
import { OrderTracker } from "@/components/order-tracker"
import type { Metadata } from "next"

export const metadata: Metadata = publicMetadata("Track Your Repair Order | KBI Services", "Track the latest status of your KBI Services repair or technician appointment securely using your order details.", "/track", "/ar/track")

export default function TrackPage() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-cyan-500/30 pb-16 lg:pb-0">
      <OrderTracker />
    </main>
  )
}
