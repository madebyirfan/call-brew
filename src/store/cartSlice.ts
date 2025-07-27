// store/cartSlice.ts
import { CartItem } from "@/types/cart";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CartState {
    items: Record<string, CartItem>; // itemId => CartItem
}

const initialState: CartState = {
    items: {},
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        incrementItem: (state, action: PayloadAction<CartItem>) => {
            const item = state.items[action.payload.id];
            if (item) {
                item.quantity += 1;
            } else {
                state.items[action.payload.id] = { ...action.payload, quantity: 1 };
            }
        },
        decrementItem: (state, action: PayloadAction<string>) => {
            const item = state.items[action.payload];
            if (item) {
                item.quantity -= 1;
                if (item.quantity <= 0) {
                    delete state.items[action.payload];
                }
            }
        },
        clearCart: (state) => {
            state.items = {};
        },
        setItems: (state, action: PayloadAction<CartItem[]>) => {
            state.items = {};
            action.payload.forEach((item) => {
                state.items[item.id] = { ...item, quantity: 0 };
            });
        },

    },
});

export const { incrementItem, decrementItem, clearCart, setItems } = cartSlice.actions;

export default cartSlice.reducer;

export type { CartItem };