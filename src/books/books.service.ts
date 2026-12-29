import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from './book.entity';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { STARTER_BOOKS } from './starter-books';

@Injectable()
export class BooksService implements OnModuleInit {
  constructor(@InjectRepository(Book) private readonly books: Repository<Book>) {}

  async onModuleInit() {
    if ((await this.books.count()) === 0) await this.books.save(STARTER_BOOKS);
  }

  list() {
    return this.books.find({ order: { title: 'ASC' } });
  }

  async getOrFail(id: number) {
    const book = await this.books.findOneBy({ id });
    if (!book) throw new NotFoundException(`Book ${id} was not found`);
    return book;
  }

  add(dto: CreateBookDto) {
    return this.books.save(this.books.create(dto));
  }

  async edit(id: number, dto: UpdateBookDto) {
    const book = await this.getOrFail(id);
    return this.books.save(this.books.merge(book, dto));
  }

  async remove(id: number) {
    await this.books.remove(await this.getOrFail(id));
  }
}
