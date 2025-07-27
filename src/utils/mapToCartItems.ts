// utils/mapToCartItems.ts
import { CartItem } from "@/store/cartSlice";
import { ItemTypeResponse } from "@/types/collections/item";

export function mapToCartItems(items: ItemTypeResponse[]): CartItem[] {
  return items.map((item) => ({
    id: item.id,
    name: item.name,
    image: item.image,
    category: item.category,
    collectionId: item.collectionId,
    sugar: item.sugar,
    quantity: 0,
  }));
}
