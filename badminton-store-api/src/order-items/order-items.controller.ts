// src/order-items/order-items.controller.ts
import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { OrderItemsService } from './order-items.service';

@Controller('order-items')
export class OrderItemsController {
  constructor(private readonly service: OrderItemsService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':orderId')
  findByOrder(@Param('orderId') orderId: number) {
    return this.service.findByOrder(orderId);
  }

  @Post()
  create(@Body() body: { orderId: number; productId: number; quantity: number }) {
    return this.service.create(body);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.service.remove(id);
  }
}
