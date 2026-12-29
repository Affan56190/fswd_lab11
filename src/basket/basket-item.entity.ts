import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { Book } from '../books/book.entity';

// One row per book in a customer's basket.
@Entity('basket_items')
@Unique(['customerId', 'book'])
export class BasketItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('int')
  customerId: number;

  @ManyToOne(() => Book, { eager: true, nullable: false, onDelete: 'CASCADE' })
  book: Book;

  @Column('int')
  copies: number;
}
