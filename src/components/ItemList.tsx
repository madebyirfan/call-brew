import React from "react";
import ItemCard from "./ItemCard";
import { ItemTypeResponse } from "@/types/collections/item";

interface ItemListProps {
  items: ItemTypeResponse[];
}

const ItemList = ({ items }: ItemListProps) => {
  return (
    <div className="space-y-4 px-4 py-4">
      <h2 className="text-xl md:text-2xl font-semibold text-[#4B2E2E]">Your requests</h2>
      <div className="grid gap-4 grid-cols-1 [@media(min-width:490px)]:grid-cols-2 [@media(min-width:700px)]:grid-cols-3 [@media(min-width:960px)]:grid-cols-4">
        {items.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default ItemList;
