import { pb } from "@/lib/pocketbase"

export function getItemImageUrl(item: {
  collectionId: string
  id: string
  image: string
}) {
  if (!item.image) return '' // or a placeholder image URL
  return `${pb.baseURL}/api/files/${item.collectionId}/${item.id}/${item.image}`
}
