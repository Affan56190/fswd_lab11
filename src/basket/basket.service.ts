import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from '../books/book.entity';
import { BooksService } from '../books/books.service';
import { BasketItem } from './basket-item.entity';
import { priceBasket } from './basket-totals';
import { AddToBasketDto } from './dto/add-to-basket.dto';
import { MAX_COPIES } from './dto/copies.dto';

@Injectable()
export class BasketService {
  constructor(
    @InjectRepository(BasketItem) private readonly basket: Repository<BasketItem>,
    private readonly booksService: BooksService,
  ) {}

  async view(customerId: number) {
    const rows = await this.basket.find({ where: { customerId }, order: { id: 'ASC' } });
    return priceBasket(rows);
  }

  async add(customerId: number, dto: AddToBasketDto) {
    const book = await this.booksService.getOrFail(dto.bookId);
    const existing = await this.findRow(customerId, dto.bookId);
    const copies = (existing?.copies ?? 0) + dto.copies;

    this.checkCopies(book, copies);
    await this.basket.save({ ...existing, customerId, book, copies });
    return this.view(customerId);
  }

  async changeCopies(customerId: number, bookId: number, copies: number) {
    const row = await this.findRow(customerId, bookId);
    if (!row) throw new NotFoundException('That book is not in the basket');

    this.checkCopies(row.book, copies);
    row.copies = copies;
    await this.basket.save(row);
    return this.view(customerId);
  }

  async remove(customerId: number, bookId: number) {
    await this.basket.delete({ customerId, book: { id: bookId } });
    return this.view(customerId);
  }

  private findRow(customerId: number, bookId: number) {
    return this.basket.findOne({ where: { customerId, book: { id: bookId } } });
  }

  private checkCopies(book: Book, copies: number) {
    if (copies > MAX_COPIES) throw new BadRequestException(`You can buy at most ${MAX_COPIES} copies of a book`);
    if (copies > book.stock) throw new BadRequestException(`Only ${book.stock} copies of "${book.title}" are in stock`);
  }
}
