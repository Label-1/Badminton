// src/api/axiosClient.ts
import axios from 'axios';

export const axiosClient = axios.create({
  baseURL: 'http://localhost:3000', // เปลี่ยนตาม backend
  headers: { 'Content-Type': 'application/json' },
});
