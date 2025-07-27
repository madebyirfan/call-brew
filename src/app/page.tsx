// app/page.tsx
import { getRooms } from "@/lib/api"
import { AllRoomsResponseType } from "@/types/collections/rooms"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  let rooms: AllRoomsResponseType = []

  try {
    rooms = await getRooms()
  } catch {
    // fallback, optional    
    console.error("Failed to fetch rooms")
    rooms = []
  }

  if (rooms.length === 0) {
    notFound();
  }

  return (
    <div className="max-w-[750px] mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold text-center text-[#4B2E2E] mb-6">Room Details</h2>

      <div className="grid gap-4">
        {rooms.map((room) => (
          <Link key={room.id} href={`/${room.id}`}>
            <div className="flex items-center justify-between p-4 rounded-lg shadow-sm bg-[#4B2E2E] text-white transition-all duration-300 hover:bg-[#6B3F3F] hover:shadow-md cursor-pointer group">
              <h3 className="text-lg font-medium">{room.name}</h3>
              <ArrowRight
                className="w-5 h-5 text-white transform transition-transform duration-300 group-hover:translate-x-1"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

