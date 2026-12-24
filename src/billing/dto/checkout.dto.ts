import { IsIn } from 'class-validator';

export class CheckoutDto {
  @IsIn(['PRO', 'BUSINESS'])
  plan!: 'PRO' | 'BUSINESS';
}
