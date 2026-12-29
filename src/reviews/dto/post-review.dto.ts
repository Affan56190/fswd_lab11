import { IsInt, IsString, Max, MaxLength, Min, MinLength } from 'class-validator';
import { Trim } from '../../common/trim';

export class PostReviewDto {
  @Trim() @IsString() @MinLength(2) @MaxLength(60)
  reader: string;

  @IsInt() @Min(1) @Max(5)
  score: number;

  @Trim() @IsString() @MinLength(5) @MaxLength(500)
  comment: string;
}
