import { IsString, IsNumber, IsOptional, ValidateNested } from 'class-validator';
import { Type as TransformType } from 'class-transformer';

class SimpleNameDto {
  @IsString()
  name: string;
}

export class CreateProductDto {
  @IsString()
  name: string;

  @IsNumber()
  price: number;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  image_url?: string;

  @IsOptional()
  @IsNumber()
  stock?: number;

  // ✅ สามารถเป็นได้ทั้ง string หรือ object
  @IsOptional()
  @ValidateNested()
  @TransformType(() => SimpleNameDto)
  brand?: string | SimpleNameDto;

  @IsOptional()
  @ValidateNested()
  @TransformType(() => SimpleNameDto)
  type?: string | SimpleNameDto;
}
