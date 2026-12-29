import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { StaffGuard } from '../common/staff.guard';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  list() {
    return this.booksService.list();
  }

  @Get(':id')
  getOne(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.getOrFail(id);
  }

  @Post()
  @UseGuards(StaffGuard)
  add(@Body() dto: CreateBookDto) {
    return this.booksService.add(dto);
  }

  @Patch(':id')
  @UseGuards(StaffGuard)
  edit(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBookDto) {
    return this.booksService.edit(id, dto);
  }

  @Delete(':id')
  @UseGuards(StaffGuard)
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.remove(id);
  }
}
