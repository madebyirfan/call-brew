// store/index.ts
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import roomReducer from "./roomSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    room: roomReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
