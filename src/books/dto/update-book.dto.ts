import { IsInt, IsOptional, Max, Min } from 'class-validator';

// Staff can correct the price and the number of copies in stock.
export class UpdateBookDto {
  @IsOptional() @IsInt() @Min(1) @Max(1000000)
  price?: number;

  @IsOptional() @IsInt() @Min(0) @Max(100000)
  stock?: number;
}
