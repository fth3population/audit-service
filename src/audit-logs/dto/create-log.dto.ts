import { ACTION_MAP, ENTITY_TYPE_MAP } from '../audit-logs.constants';
import {
  IsDate,
  IsEnum,
  IsNotEmpty,
  IsString,
  MaxLength,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { AuditLogAction } from '../enums/audit-log-action.enum';
import { AuditLogEntityType } from '../enums/audit-log-entity-type.enum';

export class CreateLogReqDto {
  @Transform(({ value }) =>
    ACTION_MAP.hasOwnProperty(value) ? ACTION_MAP[value] : value,
  )
  @IsEnum(AuditLogAction)
  action: AuditLogAction;

  @Transform(({ value }) =>
    ENTITY_TYPE_MAP.hasOwnProperty(value) ? ENTITY_TYPE_MAP[value] : value,
  )
  @IsEnum(AuditLogEntityType)
  entityType: AuditLogEntityType;

  @IsString()
  @IsNotEmpty()
  @MaxLength(128)
  entityId: string;

  @Type(() => Date)
  @IsDate()
  timestamp: Date;
}

export class CreateLogDto extends CreateLogReqDto {
  requestId: string;
}
