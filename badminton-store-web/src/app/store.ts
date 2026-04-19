// src/app/store.ts
import { configureStore } from '@reduxjs/toolkit';
import orderReducer from '../feature/orderSlice';
import cartReducer from '../feature/cartSlice';
import productReducer from '../feature/productSlice';
import brandtypeReducer from '../feature/brandTypeSlice';

export const store = configureStore({
  reducer: {
    orders: orderReducer,
    cart: cartReducer,
    products: productReducer,
    brandtype: brandtypeReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
