// src/order-items/order-items.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderItemsService } from './order-items.service';
import { OrderItemsController } from './order-items.controller';
import { OrderItem } from './entities/order-item.entity';
import { Product } from '../products/entities/product.entity';
import { Order } from '../orders/entities/order.entity'; // ✅ ต้อง import มาด้วย

@Module({
  imports: [
    TypeOrmModule.forFeature([OrderItem, Order, Product]), // ✅ เพิ่ม Order
  ],
  controllers: [OrderItemsController],
  providers: [OrderItemsService],
  exports: [OrderItemsService],
})
export class OrderItemsModule {}
