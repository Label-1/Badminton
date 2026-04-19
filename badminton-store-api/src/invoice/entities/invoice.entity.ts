import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn } from 'typeorm';
import { Order } from '../../orders/entities/order.entity';
@Entity()
export class Invoice {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('decimal')
  totalAmount: number;

  @Column()
  paymentMethod: string; // เช่น 'CASH', 'QR', 'CREDIT_CARD'

  @Column({ default: 'PAID' })
  status: string; // 'PAID', 'PENDING', 'CANCELLED'

  @OneToOne(() => Order, (order) => order.invoice)
  @JoinColumn()
  order: Order;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  issuedAt: Date;
}
