import { IsDate, IsEnum, IsInt, IsOptional, Max, Min } from 'class-validator';
import { AuditLogAction, AuditLogEntityType } from '../interfaces/enums';
import { Expose } from 'class-transformer';

export class GetLogsByFilterReqDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  page: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100)
  limit: number;

  @Expose({ name: 'entity_type' })
  @IsOptional()
  @IsEnum(AuditLogEntityType)
  entityType?: AuditLogEntityType;

  @IsOptional()
  @IsEnum(AuditLogAction)
  action?: AuditLogAction;

  @Expose({ name: 'timestamp_from' })
  @IsOptional()
  @IsDate()
  timestampFrom?: Date;

  @Expose({ name: 'timestamp_to' })
  @IsOptional()
  @IsDate()
  timestampTo?: Date;
}
