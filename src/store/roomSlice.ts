import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RoomTypeResponse } from "@/types/collections/room";
import { OfficeBoyTypeResponse } from "@/types/collections/officeBoyTypes";

type RoomState = {
  room: RoomTypeResponse | null;
  officeBoy: OfficeBoyTypeResponse[];
  loading: boolean;
  error: string | null;
};

const initialState: RoomState = {
  room: null,
  officeBoy: [],
  loading: false,
  error: null,
};

const roomSlice = createSlice({
  name: "room",
  initialState,
  reducers: {
    setRoomDetails: (
      state,
      action: PayloadAction<{ room: RoomTypeResponse; officeBoy: OfficeBoyTypeResponse[] }>
    ) => {
      state.room = action.payload.room;
      state.officeBoy = action.payload.officeBoy;
      state.loading = false;
      state.error = null;
    },
    clearRoomState: (state) => {
      state.room = null;
      state.officeBoy = [];
      state.loading = false;
      state.error = null;
    },
  },
});

export const { setRoomDetails, clearRoomState } = roomSlice.actions;
export default roomSlice.reducer;
