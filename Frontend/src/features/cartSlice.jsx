import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    addToCart: (state, action) => {
      const { product, quantity = 1 } = action.payload;

      if (!Number.isInteger(quantity) || quantity < 1 || product.stock < 1)
        return;

      const existingItem = state.items.find(
        (item) => item.product._id === product._id
      );

      if (existingItem) {
        const newQuantity = existingItem.quantity + quantity;

        if (newQuantity <= product.stock) {
          existingItem.quantity = newQuantity;
          existingItem.product = product;
        }
      } else if (quantity <= product.stock) {
        state.items.push({
          product,
          quantity,
          priceAtAdd: product.currentPrice,
        });
      }
    },

    updateQuantity: (state, action) => {
      const { productId, quantity } = action.payload;

      const item = state.items.find(
        (item) => item.product._id === productId
      );

      if (
        item &&
        Number.isInteger(quantity) &&
        quantity >= 1 &&
        quantity <= item.product.stock
      ) {
        item.quantity = quantity;
      }
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.product._id !== action.payload
      );
    },

    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const {
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;