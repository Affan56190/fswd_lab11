import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Book } from '../books/book.entity';

@Entity('reviews')
export class Review {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Book, { nullable: false, onDelete: 'CASCADE' })
  book: Book;

  @Column()
  reader: string;

  @Column('int')
  score: number;

  @Column('text')
  comment: string;

  @CreateDateColumn({ type: 'timestamptz' })
  postedAt: Date;
}
