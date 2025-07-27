import React from "react";
import Image from "next/image";
import { CategoryTypeResponse } from "@/types/collections/category";
import { getItemImageUrl } from "@/lib/helpers";

interface CategoryListProps {
  categories: CategoryTypeResponse[];
  selected: string;
  onSelect: (categoryId: string) => void;
}

const CategoryList = ({ categories, selected, onSelect }: CategoryListProps) => {
  return (
    <div className="w-full overflow-x-auto px-4 py-4 border-b">
      <div className="flex gap-4 py-4 min-w-max scroll-smooth snap-x snap-mandatory">
        {/* All Category */}
        <div className="flex flex-col items-center snap-start">
          <button
            onClick={() => onSelect("all")}
            className={`w-20 h-20 rounded-2xl transition-colors ${
              selected === "all" ? "bg-[#4B2E2E]" : "bg-[#F5F1EF]"
            } flex items-center justify-center`}
          >
            <Image
              src="/images/creamy-latte.png"
              alt="All"
              width={40}
              height={40}
              className="object-contain"
            />
          </button>
          <span
            className={`mt-2 text-sm text-center ${
              selected === "all" ? "text-[#4B2E2E] font-bold" : "text-[#4B2E2E]"
            }`}
          >
            All
          </span>
        </div>

        {/* Dynamic Categories */}
        {categories.map((cat) => (
          <div key={cat.id} className="flex flex-col items-center snap-start">
            <button
              onClick={() => onSelect(cat.id)}
              className={`w-20 h-20 rounded-2xl transition-colors ${
                selected === cat.id ? "bg-[#4B2E2E]" : "bg-[#F5F1EF]"
              } flex items-center justify-center`}
            >
              <Image
                src={getItemImageUrl(cat)}
                alt={cat.name}
                width={40}
                height={40}
                className="object-contain"
              />
            </button>
            <span
              className={`mt-2 text-sm text-center ${
                selected === cat.id ? "text-[#4B2E2E] font-bold" : "text-[#4B2E2E]"
              }`}
            >
              {cat.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryList;
