// app/[room]/page.tsx
import { notFound } from "next/navigation";
import RoomPage from "@/components/RoomPage";
import { getRoomById, getOfficeBoyByRoomId } from "@/lib/api";
import { CategoryTypeResponse } from "@/types/collections/category";

export const dynamic = "force-dynamic";

export default async function RoomDetailsPage({ params }: { params: Promise<{ room: string }> }) {
  const { room: roomId } = await params;

  const room = await getRoomById(roomId);
  if (!room) return notFound();
  const officeBoy = await getOfficeBoyByRoomId(room.id);
  const categories: CategoryTypeResponse[] = room.expand?.menu?.expand?.category || [];

  const allItems = categories.flatMap((category) =>
    category.expand?.item?.map((it) => ({
      ...it,
      category: category.id,
    })) || []
  );

  return (
    <RoomPage
      roomName={room.name}
      categories={categories}
      allItems={allItems}
      roomId={roomId}
      officeBoy={officeBoy[0]}
      roomData={room}
    />
  );
}
