// src/orders/orders.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { Order } from './entities/order.entity';
import { OrderItem } from '../order-items/entities/order-item.entity';
import { Product } from '../products/entities/product.entity'; // ✅ ต้อง import มาด้วย
import { Invoice } from 'src/invoice/entities/invoice.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Order, OrderItem, Product, Invoice]), // ✅ เพิ่ม Product ตรงนี้
  ],
  controllers: [OrdersController],
  providers: [OrdersService],
  exports: [OrdersService],
})
export class OrdersModule {}
