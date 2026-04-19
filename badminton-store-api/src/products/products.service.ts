import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { Brand } from '../brands/entities/brand.entity';
import { Type } from '../types/entities/type.entity';
import { plainToInstance } from 'class-transformer';
import { ProductResponseDto } from './dto/product-response.dto';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product) private productRepo: Repository<Product>,
    @InjectRepository(Brand) private brandRepo: Repository<Brand>,
    @InjectRepository(Type) private typeRepo: Repository<Type>,
  ) {}

  async findAll(): Promise<ProductResponseDto[]> {
    const products = await this.productRepo.find({
      where: { isDeleted: false },
      relations: ['brand', 'type'],
      order: { id: 'DESC' },
    });
    return plainToInstance(ProductResponseDto, products, { excludeExtraneousValues: true });
  }

  async findOne(id: number): Promise<ProductResponseDto> {
    const product = await this.productRepo.findOne({
      where: { id, isDeleted: false },
      relations: ['brand', 'type'],
    });
    if (!product) throw new NotFoundException('Product not found');
    return plainToInstance(ProductResponseDto, product, { excludeExtraneousValues: true });
  }

  // ✅ CREATE
  async create(createProductDto: CreateProductDto) {
    const { brand, type, ...productData } = createProductDto;

    // ✅ ตรวจสอบหรือสร้าง brand
    let brandEntity: Brand | null = null;
    const brandName = typeof brand === 'string' ? brand : brand?.name;
    if (brandName) {
      brandEntity = await this.brandRepo.findOne({ where: { name: brandName } });
      if (!brandEntity) {
        brandEntity = this.brandRepo.create({ name: brandName });
        await this.brandRepo.save(brandEntity);
      }
    }

    // ✅ ตรวจสอบหรือสร้าง type
    let typeEntity: Type | null = null;
    const typeName = typeof type === 'string' ? type : type?.name;
    if (typeName) {
      typeEntity = await this.typeRepo.findOne({ where: { name: typeName } });
      if (!typeEntity) {
        typeEntity = this.typeRepo.create({ name: typeName });
        await this.typeRepo.save(typeEntity);
      }
    }

    // ✅ สร้างสินค้าใหม่
    const product = this.productRepo.create({
      ...productData,
      brand: brandEntity || undefined,
      type: typeEntity || undefined,
    });

    const saved = await this.productRepo.save(product);
    return plainToInstance(ProductResponseDto, saved, { excludeExtraneousValues: true });
  }

  // ✅ UPDATE
  async update(id: number, data: any): Promise<ProductResponseDto> {
    const product = await this.productRepo.findOne({
      where: { id },
      relations: ['brand', 'type'],
    });
    if (!product) throw new NotFoundException('Product not found');

    // ✅ handle brand
    if (data.brand) {
      const brandName = typeof data.brand === 'string' ? data.brand : data.brand?.name;
      if (brandName) {
        let brandEntity = await this.brandRepo.findOne({ where: { name: brandName } });
        if (!brandEntity) {
          brandEntity = this.brandRepo.create({ name: brandName });
          await this.brandRepo.save(brandEntity);
        }
        product.brand = brandEntity;
      }
    }

    // ✅ handle type
    if (data.type) {
      const typeName = typeof data.type === 'string' ? data.type : data.type?.name;
      if (typeName) {
        let typeEntity = await this.typeRepo.findOne({ where: { name: typeName } });
        if (!typeEntity) {
          typeEntity = this.typeRepo.create({ name: typeName });
          await this.typeRepo.save(typeEntity);
        }
        product.type = typeEntity;
      }
    }

    Object.assign(product, {
      name: data.name ?? product.name,
      price: data.price ?? product.price,
      description: data.description ?? product.description,
      image_url: data.image_url ?? product.image_url,
      stock: data.stock ?? product.stock,
    });

    await this.productRepo.save(product);
    return plainToInstance(ProductResponseDto, product, { excludeExtraneousValues: true });
  }

  async softDelete(id: number): Promise<void> {
    await this.productRepo.update(id, { isDeleted: true });
  }
}
