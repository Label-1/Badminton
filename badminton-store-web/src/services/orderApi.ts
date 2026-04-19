// src/features/orders/orderThunks.ts
import { createAsyncThunk } from '@reduxjs/toolkit';
import { axiosClient } from './axios';

export interface OrderItem {
  id: number;
  quantity: number;
  unitPrice: number;
  product: { id: number; name: string; price: number; image_url?: string };
}

export interface Order {
  id: number;
  totalPrice: number;
  orderItems: OrderItem[];
  createdAt: string;
  address?: { id: number; address: string };
  status?: string; // ✅ เพิ่มตรงนี้
}

export interface CreateOrderPayload {
  products: { id: number; quantity: number }[];
  totalPrice: number;
  address?: string;
}

// ✅ ดึงประวัติคำสั่งซื้อ
export const fetchOrders = createAsyncThunk('orders/fetchAll', async () => {
  const res = await axiosClient.get<Order[]>('/orders');
  return res.data;
});

// ✅ สร้างคำสั่งซื้อ
export const createOrder = createAsyncThunk(
  'orders/create',
  async (payload: CreateOrderPayload) => {
    const res = await axiosClient.post<Order>('/orders', payload);
    return res.data;
  },
);
