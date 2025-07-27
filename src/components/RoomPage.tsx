// components/RoomPage.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { setItems } from "@/store/cartSlice";
import { ItemTypeResponse } from "@/types/collections/item";
import RoomHeader from "./RoomHeader";
import CategoryList from "./CategoryList";
import ItemList from "./ItemList";
import CartFooter from "./CartFooter";
import { mapToCartItems } from "@/utils/mapToCartItems";
import { CategoryTypeResponse } from "@/types/collections/category";

interface RoomPageProps {
  roomName: string;
  categories: CategoryTypeResponse[];
  allItems: ItemTypeResponse[];
}

export default function RoomPage({
  roomName,
  categories,
  allItems,
}: RoomPageProps) {
  const dispatch = useDispatch();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  useEffect(() => {
    dispatch(setItems(mapToCartItems(allItems)));
  }, [dispatch, allItems]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "all") return allItems;
    console.log(allItems, selectedCategory);
    return allItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory, allItems]);

  return (
    <div className="min-h-screen flex flex-col">
      <RoomHeader roomName={roomName} />
      <CategoryList
        categories={categories}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />
      <ItemList items={filteredItems} />
      <div className="fixed bottom-0 left-0 right-0 z-10">
        <CartFooter />
      </div>
    </div>
  );
}
