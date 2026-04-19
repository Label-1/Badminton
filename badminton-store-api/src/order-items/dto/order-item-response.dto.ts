// src/order-items/dto/order-item-response.dto.ts
import { Expose, Transform } from 'class-transformer';

export class OrderItemResponseDto {
  @Expose()
  id: number;

  @Expose()
  quantity: number;

  @Expose()
  unitPrice: number;

  @Transform(({ obj }) =>
    obj.product
      ? { id: obj.product.id, name: obj.product.name, price: obj.product.price }
      : null,
  )
  @Expose()
  product: {
    id: number;
    name: string;
    price: number;
  };
}
