import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "../features/authApi";
import { productApi } from "../features/productApi";

export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [productApi.reducerPath]: productApi.reducer
  },
  
  middleware: (getDefault) =>
    getDefault().concat(authApi.middleware, productApi.middleware),
});