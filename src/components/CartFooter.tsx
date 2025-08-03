"use client";

import React, { useState } from "react";
import { PhoneOutgoing, Bell, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCart } from "@/store/useCart";
import { pb } from "@/lib/pocketbase";
import SugarLevelModal from "./SugarLevelModal";
import Popup from "./ui/Popup";
import { useRoom } from "@/store/useRoom";
import { getItemImageUrl } from "@/lib/helpers";

interface CartFooterProps {
  roomId: string;
}

const CartFooter = ({ roomId }: CartFooterProps) => {
  const { items: cartItems, resetCart, totalQuantity } = useCart();
  const { officeBoy } = useRoom();
  const [showSugarModal, setShowSugarModal] = useState(false);
  const [sugarLevels, setSugarLevels] = useState<Record<string, Record<number, string>>>({});
  const [showPopup, setShowPopup] = useState(false);
  const [isBellIconOpen, setIsBellIconOpen] = useState(false);
  const [isPhoneIconOpen, setIsPhoneIconOpen] = useState(false);

  const itemsWithSugar = Object.values(cartItems).filter(
    (item) => item.sugar && item.quantity > 0
  );

  const togglePopup = () => {
    setShowPopup(!showPopup);
  };

  const closeToggledPopup = () => {
    setShowPopup(false);
    resetCart();
    setShowSugarModal(false);
    setSugarLevels({});
  };

  const toggleBellIconPopup = () => {
    setIsBellIconOpen(!isBellIconOpen);
  };

  const handleBellRequest = async () => {
    try {
      const data = {
        "officeboy": officeBoy[0].id,
        "room": roomId,
      };

      const record = await pb.collection('bell_request').create(data);
      console.log('Bell request successful:', record);
    } catch (error) {
      console.error('Error sending bell request:', error);
    } finally {
      setIsBellIconOpen(false);
    }
  };

  console.log(officeBoy)

  const handlePlaceOrder = () => {
    if (itemsWithSugar.length > 0) {
      const initialLevels: Record<string, Record<number, string>> = {};
      itemsWithSugar.forEach((item) => {
        const levels: Record<number, string> = {};
        for (let i = 0; i < item.quantity; i++) {
          levels[i] = "Normal"; // Default to Normal
        }
        initialLevels[item.id] = levels;
      });
      setSugarLevels(initialLevels);
      setShowSugarModal(true);
    } else {
      placeOrder({});
    }
  };

  const placeOrder = async (customSugarLevels: Record<string, Record<number, string>>) => {
    try {
      const orderData = {
        room: roomId,
        officeboy: officeBoy[0]?.id!,
        status: "Pending",
      };

      const orderResult = await pb.collection("order").create(orderData);

      if (orderResult.id) {
        const itemResultIds: string[] = [];

        for (const item of Object.values(cartItems)) {
          if (item.quantity === 0) continue;

          let sugar = "Not Applicable";
          if (item.sugar && customSugarLevels[item.id]) {
            const allLevels = Object.values(customSugarLevels[item.id]);
            sugar = Array.from(new Set(allLevels)).join(", ");
          }

          const itemData = {
            order: orderResult.id,
            item: item.id,
            qty: item.quantity,
            sugar,
          };

          const itemResult = await pb.collection("orderitem").create(itemData);
          itemResultIds.push(itemResult.id);
        }


        await pb.collection("order").update(orderResult.id, {
          orderitem: itemResultIds,
        });

        // Final sugar output for logging
        const output: Record<string, string> = {};
        Object.entries(customSugarLevels).forEach(([id, unitMap]) => {
          const levels = Object.values(unitMap).join(", ");
          output[id] = levels;
        });

        console.log("Final sugar levels:", output);
        togglePopup();
      }
    } catch (err) {
      console.error("Order error:", err);
      alert("❌ Failed to place the order.");
    }
  };

  return (
    <div className="px-4 py-4 bg-white border-t shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Delivery Guy Info */}
        <div className="flex items-center max-w-[500px] bg-white border rounded-xl px-4 py-3 gap-4 flex-1">
          <Image
            src={getItemImageUrl({
              collectionId: officeBoy[0]?.collectionId! || "",
              id: officeBoy[0]?.id || "",
              image: officeBoy[0]?.avatar! || ""
            }) || "/images/delivery_boy.jpg"}
            alt="Delivery Guy"
            width={48}
            height={48}
            className="rounded-xl object-cover"
          />
          <div className="flex-1">
            <p className="text-base font-semibold text-black">{officeBoy[0]?.name!}</p>
            <p className="text-sm text-gray-400">Delivery Guy</p>
          </div>
          <div className="flex items-center gap-2">
            <button 
              className="w-10 h-10 rounded-xl border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
              onClick={() => setIsPhoneIconOpen(true)}
            >
              <PhoneOutgoing className="w-5 h-5 text-black" />
            </button>
            <button
              className="w-10 h-10 rounded-xl border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
              onClick={toggleBellIconPopup}
            >
              <Bell className="w-5 h-5 text-black" />
            </button>
          </div>
        </div>

        {/* Total + Request Now */}
        <div className="flex items-center justify-between bg-white w-full md:w-auto md:flex-none rounded-xl px-4 py-3">
          <div className="flex flex-col">
            <span className="text-gray-400 text-sm">Total</span>
            <span className="text-[#4B2E2E] text-base font-semibold">
              {totalQuantity} Items
            </span>
          </div>

          <button
            onClick={handlePlaceOrder}
            className="ml-4 group bg-[#4B2E2E] hover:bg-white hover:shadow-lg text-white hover:text-[#4B2E2E] rounded-2xl px-5 py-3 flex items-center gap-2 transition"
          >
            Request Now
            <span className="w-6 h-6 rounded-full bg-white group-hover:bg-[#4B2E2E] flex items-center justify-center transition">
              <ChevronRight className="w-4 h-4 text-[#4B2E2E] group-hover:text-white" />
            </span>
          </button>
        </div>

        {showSugarModal && (
          <SugarLevelModal
            items={itemsWithSugar}
            sugarLevels={sugarLevels}
            onChange={(id, unitIndex, level) => {
              setSugarLevels((prev) => ({
                ...prev,
                [id]: { ...prev[id], [unitIndex]: level },
              }));
            }}
            onConfirm={() => placeOrder(sugarLevels)}
            onClose={() => setShowSugarModal(false)}
          />
        )}

        <Popup
          isOpen={isBellIconOpen}
          title={`Request ${officeBoy[0]?.name!}`}
          message={`Are you sure you want to call ${officeBoy[0]?.name!} to the office?`}
          onClose={closeToggledPopup}
          footer={
            <>
            <button
              onClick={handleBellRequest}
              className="bg-gray-200 hover:bg-gray-300 text-black px-4 py-2 rounded"
            >
              Yes
            </button>
            <button
              onClick={toggleBellIconPopup}
              className="bg-gray-200 hover:bg-gray-300 text-black px-4 py-2 rounded"
            >
              Cancel
            </button>
            </>
          }
        />
        <Popup
          isOpen={showPopup}
          title="Order Confirmed"
          message={`Your ${totalQuantity} items have been successfully requested. Please wait for delivery.`}
          onClose={closeToggledPopup}
          footer={
            <button
              onClick={closeToggledPopup}
              className="bg-gray-200 hover:bg-gray-300 text-black px-4 py-2 rounded"
            >
              Okay
            </button>
          }
        />
        <Popup
          isOpen={isPhoneIconOpen}
          title="Call to office boy"
          message={`Office boy ${officeBoy[0]?.name!} phone number is ${officeBoy[0]?.mobile!}`}
          onClose={() => setIsPhoneIconOpen(false)}
          footer={
            <button
              onClick={() => setIsPhoneIconOpen(false)}
              className="bg-gray-200 hover:bg-gray-300 text-black px-4 py-2 rounded"
            >
              Okay
            </button>
          }
        />
      </div>
    </div>
  );
};

export default CartFooter;
