// store/useCart.ts
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import {
  incrementItem,
  decrementItem,
  clearCart,
} from "@/store/cartSlice";
import type { CartItem } from "./cartSlice";

export const useCart = () => {
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.cart.items);

  const addItem = (item: CartItem) => {
    dispatch(incrementItem(item));
  };

  const removeItem = (itemId: string) => {
    dispatch(decrementItem(itemId));
  };

  const resetCart = () => {
    dispatch(clearCart());
  };

  const getItemCount = (itemId: string) => {
    return items[itemId]?.quantity || 0;
  };

  const totalQuantity = Object.values(items).reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return {
    items,
    addItem,
    removeItem,
    resetCart,
    getItemCount,
    totalQuantity,
  };
};
