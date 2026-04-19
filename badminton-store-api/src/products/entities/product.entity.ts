import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { Brand } from '../../brands/entities/brand.entity';
import { Type } from '../../types/entities/type.entity';
import { OrderItem } from '../../order-items/entities/order-item.entity'; // ✅ path ต้องตรง!

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({length: 255})
  name: string;
 
  @Column('decimal')
  price: number;

  @Column('longtext',{ nullable: true })
  description: string;

  @Column('longtext', { nullable: true })
  image_url: string;

  @Column({ default: 0 })
  stock: number;

  @ManyToOne(() => Brand, (brand) => brand.products)
  brand: Brand;

  @ManyToOne(() => Type, (type) => type.products)
  type: Type;

  // inverse relation so TypeORM can find Product#orderItems metadata
  @OneToMany(() => OrderItem, (orderItem) => orderItem.product)
  orderItems: OrderItem[];

  @Column({ default: false })
  isDeleted: boolean;
}
