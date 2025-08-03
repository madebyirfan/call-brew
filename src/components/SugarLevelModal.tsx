"use client";

import { CartItem } from "@/types/cart";
import React from "react";
import Image from "next/image";
import { getItemImageUrl } from "@/lib/helpers";
import { X } from "lucide-react";

const getSugarLevel = (value: string | number) => {
  switch (value) {
    case "0":
    case 0:
      return "No Sugar";
    case "1":
    case 1:
      return "Low";
    case "2":
    case 2:
      return "Normal";
    case "3":
    case 3:
      return "High";
    default:
      return "Not Applicable";
  }
};

const sugarLabels = ["No Sugar", "Low", "Normal", "High"];

interface SugarLevelModalProps {
  items: CartItem[];
  sugarLevels: Record<string, Record<number, string>>;
  onChange: (id: string, index: number, value: string) => void;
  onConfirm: () => void;
  onClose: () => void;
}

const SugarLevelModal: React.FC<SugarLevelModalProps> = ({
  items,
  sugarLevels,
  onChange,
  onConfirm,
  onClose,
}) => {
  const flattenedItems = items.flatMap((item) =>
    Array.from({ length: item.quantity }, (_, index) => ({
      ...item,
      unitIndex: index,
      key: `${item.id}-${index}`,
    }))
  );

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center px-2">
      <div className="relative bg-white rounded-xl p-4 sm:p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-black transition"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-lg font-bold mb-6 text-center sm:text-left">
          Choose the amount of sugar level for Each Item
        </h2>

        <div className="space-y-6">
          {flattenedItems.map((item) => (
            <div
              key={item.key}
              className="border p-4 rounded-lg flex flex-col items-center sm:items-start text-center sm:text-left"
            >
              <div className="w-[120px] h-[120px] relative mb-3 border rounded overflow-hidden">
                <Image
                  src={getItemImageUrl(item)}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>

              <p className="font-semibold mb-3">
                {item.name} - Quantity #{item.unitIndex + 1}
              </p>

              <input
                type="range"
                min="0"
                max="3"
                step="1"
                value={
                  sugarLevels[item.id]?.[item.unitIndex]
                    ? sugarLabels.indexOf(sugarLevels[item.id][item.unitIndex])
                    : 2 // default to "Normal"
                }
                onChange={(e) =>
                  onChange(
                    item.id,
                    item.unitIndex,
                    getSugarLevel(Number(e.target.value))
                  )
                }
                className="w-full accent-[#8B4513]"
              />
              <div className="flex justify-between text-sm text-gray-500 w-full mt-1">
                {sugarLabels.map((label, index) => (
                  <span key={index}>{label}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-right">
          <button
            onClick={onConfirm}
            className="bg-[#4B2E2E] text-white px-6 py-2 rounded-lg hover:bg-[#321b1b]"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default SugarLevelModal;
