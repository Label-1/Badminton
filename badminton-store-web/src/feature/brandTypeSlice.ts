import { createSlice } from '@reduxjs/toolkit';
import { fetchBrands, fetchTypes, type Brand, type Type } from '../services/brandTypeApi';

interface BrandTypeState {
  brands: Brand[];
  types: Type[];
  loading: boolean;
  error: string | null;
}

const initialState: BrandTypeState = {
  brands: [],
  types: [],
  loading: false,
  error: null,
};

const brandTypeSlice = createSlice({
  name: 'brandType',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // 🧾 fetchBrands
      .addCase(fetchBrands.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBrands.fulfilled, (state, action) => {
        state.loading = false;
        state.brands = action.payload;
      })
      .addCase(fetchBrands.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'โหลดแบรนด์ไม่สำเร็จ';
      })
      // 🧾 fetchTypes
      .addCase(fetchTypes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTypes.fulfilled, (state, action) => {
        state.loading = false;
        state.types = action.payload;
      })
      .addCase(fetchTypes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'โหลดประเภทไม่สำเร็จ';
      });
  },
});

export default brandTypeSlice.reducer;
