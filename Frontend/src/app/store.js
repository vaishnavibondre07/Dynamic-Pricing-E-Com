import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "../features/authApi";
import { productApi } from "../features/productApi";
import { orderApi } from "../features/orderApi";

export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [productApi.reducerPath]: productApi.reducer,
    [orderApi.reducerPath]: orderApi.reducer,
  },
  
  middleware: (getDefault) =>
    getDefault().concat(authApi.middleware, productApi.middleware, orderApi.middleware),
});