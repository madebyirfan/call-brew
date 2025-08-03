"use client";

import React from "react";
import { X } from "lucide-react";

interface PopupProps {
  title: string;
  message: string;
  isOpen: boolean;
  onClose: () => void;
  footer?: React.ReactNode;
}

const Popup: React.FC<PopupProps> = ({ title, message, isOpen, onClose, footer }) => {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[1000] bg-black bg-opacity-70 flex justify-center items-center animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-gradient-to-br from-[#643932] to-[#d3a598] text-white rounded-2xl shadow-xl p-6 w-[90%] max-w-[800px] relative animate-slide-in"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white text-2xl hover:text-gray-200 focus:outline-none"
        >
          <X />
        </button>

        {/* Header */}
        <div className="mb-4 border-b border-white/30 pb-2">
          <h2 className="text-2xl font-semibold">{title}</h2>
        </div>

        {/* Message */}
        <div className="text-lg mb-6 leading-relaxed">{message}</div>

        {/* Footer */}
        {footer && (
          <div className="flex justify-end gap-3">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

export default Popup;
