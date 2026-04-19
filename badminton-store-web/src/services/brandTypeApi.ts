// src/services/brandTypeApi.ts
import { axiosClient } from './axios';
import { createAsyncThunk } from '@reduxjs/toolkit';

export interface Brand { id: number; name: string }
export interface Type { id: number; name: string }

// ✅ ดึงแบรนด์ทั้งหมด
export const fetchBrands = createAsyncThunk<Brand[]>(
  'brands/fetchAll',
  async () => {
    const res = await axiosClient.get('/brands');
    return res.data;
  }
);

// ✅ ดึงประเภททั้งหมด
export const fetchTypes = createAsyncThunk<Type[]>(
  'types/fetchAll',
  async () => {
    const res = await axiosClient.get('/types');
    return res.data;
  }
);
