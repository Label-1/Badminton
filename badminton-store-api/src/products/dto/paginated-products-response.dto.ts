import { Expose, Type } from 'class-transformer';
import { ProductResponseDto } from './product-response.dto';

class PaginationMeta {
  @Expose() totalItems: number;
  @Expose() itemCount: number;
  @Expose() itemsPerPage: number;
  @Expose() totalPages: number;
  @Expose() currentPage: number;
}

export class PaginatedProductsResponseDto {
  @Expose()
  isPagination: boolean; // ✅ เพิ่ม flag ตัวนี้

  @Expose()
  @Type(() => ProductResponseDto)
  data: ProductResponseDto[];

  @Expose()
  @Type(() => PaginationMeta)
  meta: PaginationMeta;
}
