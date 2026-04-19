// src/order-items/order-items.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderItem } from './entities/order-item.entity';
import { Order } from '../orders/entities/order.entity';
import { Product } from '../products/entities/product.entity';
import { plainToInstance } from 'class-transformer';
import { OrderItemResponseDto } from './dto/order-item-response.dto';

@Injectable()
export class OrderItemsService {
  constructor(
    @InjectRepository(OrderItem)
    private orderItemRepo: Repository<OrderItem>,
    @InjectRepository(Order)
    private orderRepo: Repository<Order>,
    @InjectRepository(Product)
    private productRepo: Repository<Product>,
  ) {}

  async findAll(): Promise<OrderItemResponseDto[]> {
    const items = await this.orderItemRepo.find({ relations: ['product'] });
    return plainToInstance(OrderItemResponseDto, items, {
      excludeExtraneousValues: true,
    });
  }

  async findByOrder(orderId: number): Promise<OrderItemResponseDto[]> {
    const items = await this.orderItemRepo.find({
      where: { order: { id: orderId } },
      relations: ['product'],
    });
    return plainToInstance(OrderItemResponseDto, items, {
      excludeExtraneousValues: true,
    });
  }

  async create(data: { orderId: number; productId: number; quantity: number }) {
    const order = await this.orderRepo.findOne({ where: { id: data.orderId } });
    const product = await this.productRepo.findOne({
      where: { id: data.productId },
    });

    if (!order || !product) throw new NotFoundException('Invalid order or product');

    const item = this.orderItemRepo.create({
      order,
      product,
      quantity: data.quantity,
      unitPrice: product.price,
    });
    await this.orderItemRepo.save(item);

    return plainToInstance(OrderItemResponseDto, item, {
      excludeExtraneousValues: true,
    });
  }

  async remove(id: number) {
    const item = await this.orderItemRepo.findOne({ where: { id } });
    if (!item) throw new NotFoundException('Order item not found');
    await this.orderItemRepo.remove(item);
    return { message: 'deleted' };
  }
}
