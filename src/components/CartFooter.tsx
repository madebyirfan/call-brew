"use client";

import React from "react";
import { PhoneOutgoing, Bell, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCart } from "@/store/useCart";

const CartFooter = () => {
  const { totalQuantity } = useCart();

  return (
    <div className="px-4 py-4 bg-white border-t shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Delivery Guy Info */}
        <div className="flex items-center max-w-[500px] bg-white border rounded-xl px-4 py-3 gap-4 flex-1">
          <Image
            src="/images/delivery_boy.jpg"
            alt="Delivery Guy"
            width={48}
            height={48}
            className="rounded-xl object-cover"
          />
          <div className="flex-1">
            <p className="text-base font-semibold text-black">Khurram Mushtaq</p>
            <p className="text-sm text-gray-400">Delivery Guy</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-xl border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition">
              <PhoneOutgoing className="w-5 h-5 text-black" />
            </button>
            <button className="w-10 h-10 rounded-xl border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition">
              <Bell className="w-5 h-5 text-black" />
            </button>
          </div>
        </div>

        {/* Total + Request Now */}
        <div className="flex items-center justify-between bg-white w-full md:w-auto md:flex-none rounded-xl px-4 py-3">
          <div className="flex flex-col">
            <span className="text-gray-400 text-sm">Total</span>
            <span className="text-[#4B2E2E] text-base font-semibold">{totalQuantity} Items</span>
          </div>

          <button className="ml-4 group bg-[#4B2E2E] hover:bg-white hover:shadow-lg text-white hover:text-[#4B2E2E] rounded-2xl px-5 py-3 flex items-center gap-2 transition">
            Request Now
            <span className="w-6 h-6 rounded-full bg-white group-hover:bg-[#4B2E2E] flex items-center justify-center transition">
              <ChevronRight className="w-4 h-4 text-[#4B2E2E] group-hover:text-white" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartFooter;
