import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

export interface OrderLine {
  bookId: number;
  title: string;
  price: number;
  copies: number;
}

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('int')
  customerId: number;

  @Column()
  name: string;

  @Column()
  phone: string;

  @Column()
  address: string;

  @Column()
  city: string;

  @Column()
  payment: string;

  // Copy of the basket at checkout, so later price changes do not alter old orders
  @Column('jsonb')
  lines: OrderLine[];

  @Column('int')
  delivery: number;

  @Column('int')
  total: number;

  @Column({ default: 'Placed' })
  status: string;

  @CreateDateColumn({ type: 'timestamptz' })
  placedAt: Date;
}
