import { IsDate, IsEnum, IsInt, IsOptional, Max, Min } from 'class-validator';
import { Expose } from 'class-transformer';
import { AuditLogEntityType } from '../enums/audit-log-entity-type.enum';
import { AuditLogAction } from '../enums/audit-log-action.enum';

export class GetLogsByFilterReqDto {
  @IsInt()
  @Min(1)
  page: number;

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
