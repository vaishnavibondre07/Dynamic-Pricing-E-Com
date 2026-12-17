import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "../features/authApi";
import { productApi } from "../features/productApi";
import { reviewApi } from "../features/reviewApi";
import { orderApi } from "../features/orderApi";
import cartReducer from "../features/cartSlice";


export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [productApi.reducerPath]: productApi.reducer,
    [reviewApi.reducerPath]: reviewApi.reducer,
    [orderApi.reducerPath]: orderApi.reducer,
    cart: cartReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      productApi.middleware,
      reviewApi.middleware,
      orderApi.middleware
    ),
});
