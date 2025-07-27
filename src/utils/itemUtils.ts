// utils/itemUtils.ts
import { ItemTypeResponse } from "@/types/collections/item";
import { CartItem } from "@/types/cart";

export function convertToCartItem(item: ItemTypeResponse): CartItem {
  return {
    id: item.id,
    name: item.name,
    image: item.image,
    quantity: 0, // default, store handles this
    collectionId: item.collectionId,
    sugar: item.sugar,
    category: item.category,
  };
}
