import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { BasketService } from './basket.service';
import { AddToBasketDto } from './dto/add-to-basket.dto';
import { CopiesDto } from './dto/copies.dto';

@Controller('customers/:customerId/basket')
export class BasketController {
  constructor(private readonly basketService: BasketService) {}

  @Get()
  view(@Param('customerId', ParseIntPipe) customerId: number) {
    return this.basketService.view(customerId);
  }

  @Post()
  add(@Param('customerId', ParseIntPipe) customerId: number, @Body() dto: AddToBasketDto) {
    return this.basketService.add(customerId, dto);
  }

  @Put(':bookId')
  changeCopies(
    @Param('customerId', ParseIntPipe) customerId: number,
    @Param('bookId', ParseIntPipe) bookId: number,
    @Body() dto: CopiesDto,
  ) {
    return this.basketService.changeCopies(customerId, bookId, dto.copies);
  }

  @Delete(':bookId')
  remove(@Param('customerId', ParseIntPipe) customerId: number, @Param('bookId', ParseIntPipe) bookId: number) {
    return this.basketService.remove(customerId, bookId);
  }
}
