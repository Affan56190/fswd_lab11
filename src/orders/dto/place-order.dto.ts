import { IsIn, IsInt, IsString, Matches, Min, MinLength } from 'class-validator';
import { Trim } from '../../common/trim';

export const PAYMENTS = ['Cash on Delivery', 'Bank Transfer'];

export class PlaceOrderDto {
  @IsInt() @Min(1)
  customerId: number;

  @Trim() @IsString() @MinLength(3)
  name: string;

  @Trim() @Matches(/^03\d{2}-?\d{7}$/, { message: 'phone must look like 0300-1234567' })
  phone: string;

  @Trim() @IsString() @MinLength(10)
  address: string;

  @Trim() @IsString() @MinLength(3)
  city: string;

  @IsIn(PAYMENTS, { message: `payment must be one of: ${PAYMENTS.join(', ')}` })
  payment: string;
}
