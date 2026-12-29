import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { PostReviewDto } from './dto/post-review.dto';
import { ReviewsService } from './reviews.service';

@Controller('books/:bookId/reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Get()
  list(@Param('bookId', ParseIntPipe) bookId: number) {
    return this.reviewsService.listFor(bookId);
  }

  @Post()
  post(@Param('bookId', ParseIntPipe) bookId: number, @Body() dto: PostReviewDto) {
    return this.reviewsService.post(bookId, dto);
  }
}
