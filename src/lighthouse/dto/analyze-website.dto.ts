import { IsIn, IsString, IsUrl, MaxLength } from 'class-validator';

export class AnalyzeWebsiteDto {
  @IsString()
  @MaxLength(2048)
  @IsUrl({
    protocols: ['http', 'https'],
    require_protocol: true,
    require_tld: true,
  })
  url!: string;

  @IsIn(['mobile', 'desktop'])
  device!: 'mobile' | 'desktop';
}
