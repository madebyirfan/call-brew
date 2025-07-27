// components/RoomHeader.tsx
"use client";

import { MapPin } from "lucide-react";

interface RoomHeaderProps {
  roomName: string;
}

const RoomHeader = ({ roomName }: RoomHeaderProps) => {
  return (
    <header className="p-4 block mx-auto border-b border-gray-200">
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <MapPin className="w-4 h-4 text-[#5C4033]" /> {/* brown-600 equivalent */}
        <span>{roomName}</span>
      </div>
    </header>
  );
};

export default RoomHeader;
