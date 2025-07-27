
import { RoomTypeResponse } from '@/types/collections/room';
import { pb } from './pocketbase';
import { AllRoomsResponseType } from '@/types/collections/rooms';

export const getRooms = async () => {
    try {
        const res: AllRoomsResponseType = await pb.collection('rooms').getFullList({
            expand: 'floor.location',
            sort: '-created',
        })
        return res
    } catch (error: unknown) {
        const err = error as {
            message?: string
            status?: number
            url?: string
            response?: unknown
            stack?: string
        }

        console.error('[ Server ] getRooms() error:', {
            message: err?.message,
            status: err?.status,
            url: err?.url,
            data: err?.response,
            stack: err?.stack,
        })

        return [] // fallback to avoid crash
    }
}


// lib/api.ts
export const getRoomById = async (id: string) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_PB_URL}/api/collections/rooms/records/${id}?expand=menu.category.item`,
    {
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    }
  );

  if (!res.ok) return null;

  const data: RoomTypeResponse = await res.json();

  return data;
};


