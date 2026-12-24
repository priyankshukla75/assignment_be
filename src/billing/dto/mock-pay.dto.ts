import { IsString, MaxLength, MinLength } from 'class-validator';

export class MockPayDto {
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  checkoutId!: string;
}
