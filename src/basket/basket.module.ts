import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BooksModule } from '../books/books.module';
import { BasketItem } from './basket-item.entity';
import { BasketController } from './basket.controller';
import { BasketService } from './basket.service';

@Module({
  imports: [TypeOrmModule.forFeature([BasketItem]), BooksModule],
  controllers: [BasketController],
  providers: [BasketService],
})
export class BasketModule {}
