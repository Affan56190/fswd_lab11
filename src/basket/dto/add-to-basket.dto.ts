import { IsInt, Min } from 'class-validator';
import { CopiesDto } from './copies.dto';

export class AddToBasketDto extends CopiesDto {
  @IsInt() @Min(1)
  bookId: number;
}
