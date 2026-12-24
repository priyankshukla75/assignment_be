import { IsBoolean, IsIn, IsInt } from 'class-validator';

export class UpdateProjectScheduleDto {
  @IsBoolean()
  enabled!: boolean;

  @IsInt()
  @IsIn([15, 60, 1440])
  intervalMinutes!: 15 | 60 | 1440;
}
