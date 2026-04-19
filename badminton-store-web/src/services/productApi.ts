import { createAsyncThunk } from '@reduxjs/toolkit';
import { axiosClient } from './axios';

// ✅ Interface ตาม backend
export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  description: string;
  image_url: string;
  brand?: { id?: number; name?: string }; // <— optional id และ brand ทั้ง object
  type?: { id?: number; name?: string };
}


// ✅ ดึงสินค้าทั้งหมด
export const fetchProducts = createAsyncThunk<Product[]>(
  'products/fetchAll',
  async () => {
    const res = await axiosClient.get('/products');
    return res.data;
  }
);

// ✅ ดึงสินค้าตาม id
export const fetchProductById = createAsyncThunk<Product, number>(
  'products/fetchById',
  async (id) => {
    const res = await axiosClient.get(`/products/${id}`);
    return res.data;
  }
);

// ✅ สร้างสินค้าใหม่ (พร้อมสร้าง brand/type ใหม่ได้)
export const createProduct = createAsyncThunk<
  Product,
  {
    name: string;
    price: number;
    stock?: number;
    image_url?: string;
    description?: string;
    brand?: { id?: number; name?: string };
    type?: { id?: number; name?: string };
  }
>('products/create', async (data) => {
  const res = await axiosClient.post('/products', data);
  return res.data;
});

// ✅ อัปเดตสินค้า
export const updateProduct = createAsyncThunk<
  Product,
  { id: number; data: Partial<Product> }
>('products/update', async ({ id, data }) => {
  const res = await axiosClient.patch(`/products/${id}`, data);
  return res.data;
});

// ✅ ลบสินค้า
export const deleteProduct = createAsyncThunk<void, number>(
  'products/delete',
  async (id) => {
    await axiosClient.delete(`/products/${id}`);
  }
);

