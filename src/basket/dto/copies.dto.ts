import { IsInt, Max, Min } from 'class-validator';

export const MAX_COPIES = 5;

export class CopiesDto {
  @IsInt() @Min(1) @Max(MAX_COPIES)
  copies: number;
}
