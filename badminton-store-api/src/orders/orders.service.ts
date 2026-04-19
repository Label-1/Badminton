// src/orders/orders.service.ts
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { OrderItem } from '../order-items/entities/order-item.entity';
import { Product } from '../products/entities/product.entity';
import { Invoice } from '../invoice/entities/invoice.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order) private orderRepo: Repository<Order>,
    @InjectRepository(OrderItem) private orderItemRepo: Repository<OrderItem>,
    @InjectRepository(Product) private productRepo: Repository<Product>,
    @InjectRepository(Invoice) private invoiceRepo: Repository<Invoice>,
  ) {}

  async findAll(): Promise<Order[]> {
    return this.orderRepo.find({
      relations: ['orderItems', 'orderItems.product', 'invoice'],
      order: { id: 'DESC' },
    });
  }

  // ✅ ดึงคำสั่งซื้อเดียว (ถ้าต้องการ)
  async findOne(id: number): Promise<Order> {
    const order = await this.orderRepo.findOne({
      where: { id },
      relations: ['orderItems', 'orderItems.product', 'invoice'],
    });
    if (!order) throw new NotFoundException('ไม่พบคำสั่งซื้อนี้');
    return order;
  }

  // ✅ สร้างคำสั่งซื้อ
  async createOrder(items: { productId: number; quantity: number }[]): Promise<Order> {
    if (!items || items.length === 0) {
      throw new BadRequestException('ไม่มีสินค้าในคำสั่งซื้อ');
    }

    // ✅ 1. ดึงสินค้าทั้งหมดจาก DB
    const products = await this.productRepo.findByIds(items.map((i) => i.productId));

    // ✅ 2. สร้าง OrderItem
    const orderItems = items.map((i) => {
      const product = products.find((p) => p.id === i.productId);
      if (!product) throw new NotFoundException(`Product ID ${i.productId} not found`);
      const orderItem = this.orderItemRepo.create({
        product,
        quantity: i.quantity,
        unitPrice: product.price,
      });
      return orderItem;
    });

    // ✅ 3. คำนวณราคารวม
    const total = orderItems.reduce(
      (sum, item) => sum + Number(item.unitPrice) * item.quantity,
      0,
    );

    // ✅ 4. สร้าง Order
    const order = this.orderRepo.create({ totalPrice: total, orderItems });
    const savedOrder = await this.orderRepo.save(order);

    // ✅ 5. สร้าง Invoice
    const invoice = this.invoiceRepo.create({
      totalAmount: total,
      paymentMethod: 'CASH',
      order: savedOrder,
    });
    await this.invoiceRepo.save(invoice);

    return savedOrder;
  }
}
