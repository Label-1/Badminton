// src/products/dto/product-response.dto.ts
import { Expose, Transform } from 'class-transformer';

export class ProductResponseDto {
  @Expose()
  id: number;

  @Expose()
  name: string;

  @Expose()
  price: number;

  @Expose()
  description: string;

  @Expose()
  image_url: string;

  @Expose()
  stock: number;

  @Transform(({ obj }) => (obj.brand ? { id: obj.brand.id, name: obj.brand.name } : null))
  @Expose()
  brand: { id: number; name: string };

  @Transform(({ obj }) => (obj.type ? { id: obj.type.id, name: obj.type.name } : null))
  @Expose()
  type: { id: number; name: string };
}
