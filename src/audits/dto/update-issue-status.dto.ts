import { IsEnum } from 'class-validator';
import { IssueStatus } from '../../generated/prisma/client.js';

export class UpdateIssueStatusDto {
  @IsEnum(IssueStatus)
  status!: IssueStatus;
}
