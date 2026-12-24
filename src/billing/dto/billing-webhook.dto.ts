import { IsIn, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class BillingWebhookDto {
  @IsString()
  @MinLength(8)
  @MaxLength(150)
  id!: string;

  @IsIn([
    'payment_succeeded',
    'plan_changed',
    'subscription_cancelled',
    'payment_failed',
  ])
  type!: 'payment_succeeded' | 'plan_changed' | 'subscription_cancelled' | 'payment_failed';

  @IsString()
  @MinLength(1)
  @MaxLength(100)
  userId!: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  checkoutId?: string;

  @IsOptional()
  @IsIn(['FREE', 'PRO', 'BUSINESS'])
  plan?: 'FREE' | 'PRO' | 'BUSINESS';
}
