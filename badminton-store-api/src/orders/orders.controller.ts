// src/orders/orders.controller.ts
import { Controller, Post, Get, Body } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  async create(@Body() body: { items: { productId: number; quantity: number }[] }) {
    return this.ordersService.createOrder(body.items);
  }

  @Get()
  async findAll() {
    return this.ordersService.findAll();
  }
}

