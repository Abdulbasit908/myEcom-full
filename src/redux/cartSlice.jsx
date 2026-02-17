import { createSlice } from "@reduxjs/toolkit";

const initialState = JSON.parse(localStorage.getItem("cart")) ?? [];

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      // 1. Firebase Timestamp ko string mein convert karna taaki error na aaye
      const item = {
        ...action.payload,
        time: action.payload.time?.toString(), // Fixes non-serializable error
        quantity: 1, // Fixes NaN error by initializing quantity
      };

      // Check karein agar item pehle se cart mein hai
      const existingItem = state.find((i) => i.id === item.id);
      if (existingItem) {
        existingItem.quantity++;
      } else {
        state.push(item);
      }
    },
    deleteFromCart: (state, action) => {
      return state.filter((item) => item.id !== action.payload.id);
    },
    incrementQuantity: (state, action) => {
      state.map((item) => {
        if (item.id === action.payload) {
          item.quantity++;
        }
        return item;
      });
    },
    decrementQuantity: (state, action) => {
      state.map((item) => {
        if (item.id === action.payload && item.quantity > 1) {
          item.quantity--;
        }
        return item;
      });
    },
    clearCart: (state) => {
      return [];
    },
  },
});

export const {
  addToCart,
  deleteFromCart,
  incrementQuantity,
  decrementQuantity,
  clearCart
} = cartSlice.actions;
export default cartSlice.reducer;
