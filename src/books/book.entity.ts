import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('books')
export class Book {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  author: string;

  @Column()
  genre: string;

  @Column('text')
  summary: string;

  // Whole rupees
  @Column('int')
  price: number;

  @Column('int', { default: 0 })
  stock: number;

  // Average of the reviews, updated whenever a review is posted
  @Column('float', { default: 0 })
  rating: number;
}
