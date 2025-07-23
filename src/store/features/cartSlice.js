import { createSlice } from "@reduxjs/toolkit";

const saveCart = localStorage.getItem("cartItems");
const initialState = {
  items: saveCart ? JSON.parse(saveCart) : [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const existing = state.items.find((item) => item.id === product.id);
      if (existing) {
        existing.quantity += product.quantity || 1;
      } else {
        state.items.push({ ...product, quantity: product.quantity || 1 });
      }

      localStorage.setItem("cartItems", JSON.stringify(state.items));
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
      localStorage.setItem("cartItems", JSON.stringify(state.items));
    },
    clearCart(state) {
      state.items = [];
      localStorage.setItem("cartItems", JSON.stringify(state.items));
    },

    updateQuantity(state, action) {
      const { id, quantity } = action.payload;

      if (quantity >= 1 && quantity <= 99)
        state.items = state.items.map((item) =>
          item.id === id ? { ...item, quantity } : item
        );
    },
  },
});

export const { addToCart, removeFromCart, clearCart, updateQuantity } =
  cartSlice.actions;
export default cartSlice.reducer;
