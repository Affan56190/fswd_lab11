import { IsInt, IsNotEmpty, IsString, Max, Min } from 'class-validator';
import { Trim } from '../../common/trim';

export class CreateBookDto {
  @Trim() @IsString() @IsNotEmpty()
  title: string;

  @Trim() @IsString() @IsNotEmpty()
  author: string;

  @Trim() @IsString() @IsNotEmpty()
  genre: string;

  @Trim() @IsString() @IsNotEmpty()
  summary: string;

  @IsInt() @Min(1) @Max(1000000)
  price: number;

  @IsInt() @Min(0) @Max(100000)
  stock: number;
}
