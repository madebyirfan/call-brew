"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { getOfficeBoyByRoomId } from "@/lib/api";
import { setRoomDetails } from "@/store/roomSlice";

export const useRoom = () => {
  const dispatch = useDispatch();

  const room = useSelector((state: RootState) => state.room.room);
  const officeBoy = useSelector((state: RootState) => state.room.officeBoy);

  useEffect(() => {
    async function loadOfficeBoyIfNeeded() {
      if (room && (!officeBoy || officeBoy.length === 0)) {
        const fetchedOfficeBoy = await getOfficeBoyByRoomId(room.id);
        dispatch(setRoomDetails({ room, officeBoy: fetchedOfficeBoy }));
      }
    }

    loadOfficeBoyIfNeeded();
  }, [dispatch, room, officeBoy]);

  return {
    room,
    officeBoy
  }
};
