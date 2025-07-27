// lib/notifications.ts
import webpush from "web-push"
import type { PushSubscription } from "web-push"

webpush.setVapidDetails(
  process.env.VAPID_EMAIL!,
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!
)

export const subscriptions: PushSubscription[] = [] // Replace with DB logic in production

export async function notifyAll(message: string) {
  for (const sub of subscriptions) {
    await webpush.sendNotification(sub, JSON.stringify({ title: "Coffee Update", body: message }))
  }
}
