// app/api/save-subscription/route.ts
import { subscriptions } from "@/lib/notifications"

export async function POST(req: Request) {
  const subscription = await req.json()
  subscriptions.push(subscription)
  return new Response("Subscribed", { status: 201 })
}