"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Minus } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { incrementItem, decrementItem } from "@/store/cartSlice";
import ItemModal from "./ItemModal";
import { ItemTypeResponse } from "@/types/collections/item";
import { convertToCartItem } from "@/utils/itemUtils";
import { getItemImageUrl } from "@/lib/helpers";

interface ItemCardProps {
  item: ItemTypeResponse;
}

const ItemCard = ({ item }: ItemCardProps) => {
  const dispatch = useDispatch();
  const cartItem = useSelector((state: RootState) => state.cart.items[item.id]);
  const count = cartItem?.quantity ?? 0;

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleIncrement = () => {
    dispatch(incrementItem(convertToCartItem(item)));
  };

  const handleDecrement = () => {
    dispatch(decrementItem(item.id));
  };

  return (
    <>
      <div className="flex items-center gap-4 py-4">
        {/* Image */}
        <div
          onClick={() => setIsModalOpen(true)}
          className="hover:bg-[#fdf7f2] rounded-2xl cursor-zoom-in"
        >
          <Image
            src={getItemImageUrl(item)}
            alt={item.name}
            width={80}
            height={80}
            className="rounded-2xl border w-20 h-20 object-cover"
          />
        </div>

        {/* Info + Controls */}
        <div className="flex-1">
          <h3 className="text-base font-semibold text-[#262626] mb-2">{item.name}</h3>
          <div className="flex items-center gap-4">
            <button
              onClick={handleDecrement}
              disabled={count === 0}
              className="w-6 h-6 rounded-full border border-[#f0eae6] flex items-center justify-center text-[#8B4513] disabled:opacity-30"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="text-base font-medium text-black">{count}</span>
            <button
              onClick={handleIncrement}
              className="w-6 h-6 rounded-full border border-[#f0eae6] flex items-center justify-center text-[#8B4513]"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <ItemModal
          item={item}
          open={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
};

export default ItemCard;
