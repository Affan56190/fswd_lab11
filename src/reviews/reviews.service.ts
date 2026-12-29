import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Book } from '../books/book.entity';
import { BooksService } from '../books/books.service';
import { PostReviewDto } from './dto/post-review.dto';
import { Review } from './review.entity';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review) private readonly reviews: Repository<Review>,
    private readonly booksService: BooksService,
    private readonly dataSource: DataSource,
  ) {}

  async listFor(bookId: number) {
    await this.booksService.getOrFail(bookId);
    return this.reviews.find({ where: { book: { id: bookId } }, order: { id: 'DESC' } });
  }

  // Saves the review and refreshes the average score shown on the book.
  async post(bookId: number, dto: PostReviewDto) {
    await this.booksService.getOrFail(bookId);
    return this.dataSource.transaction(async (manager) => {
      const { id } = await manager.save(Review, { ...dto, book: { id: bookId } });
      const average = await manager.average(Review, 'score', { book: { id: bookId } });
      await manager.update(Book, bookId, { rating: Math.round(Number(average) * 10) / 10 });
      return manager.findOneByOrFail(Review, { id });
    });
  }
}
