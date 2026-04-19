// src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true }); // ✅ เปิด CORS พื้นฐาน

  // ✅ แนะนำ: ตั้งค่า CORS แบบระบุ origin ชัดเจน
  app.enableCors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'], // frontend URLs
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true, // ถ้าคุณใช้ cookies หรือ session
  });

  await app.listen(3000);
}
bootstrap();
