// src/features/orders/orderSlice.ts
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { fetchOrders, createOrder, type Order } from '../services/orderApi';

interface OrdersState {
  items: Order[];
  loading: boolean;
  error: string | null;
}

const initialState: OrdersState = {
  items: [],
  loading: false,
  error: null,
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // ✅ fetchOrders
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action: PayloadAction<Order[]>) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'โหลดข้อมูลคำสั่งซื้อไม่สำเร็จ';
      })

      // ✅ createOrder
      .addCase(createOrder.fulfilled, (state, action: PayloadAction<Order>) => {
        state.items.unshift(action.payload); // เพิ่ม order ใหม่ไว้ข้างบน
      });
  },
});

export default ordersSlice.reducer;