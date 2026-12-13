import {
  Column,
  CreatedAt,
  DataType,
  Model,
  Table,
  UpdatedAt,
} from 'sequelize-typescript';
import { IAuditLog } from '../interfaces/audit-log.interface';
import {
  CreationOptional,
  InferAttributes,
  InferCreationAttributes,
} from 'sequelize';
import { AuditLogAction } from '../enums/audit-log-action.enum';
import { AuditLogEntityType } from '../enums/audit-log-entity-type.enum';

@Table({ tableName: 'audit_logs', underscored: true })
export class AuditLog
  extends Model<InferAttributes<AuditLog>, InferCreationAttributes<AuditLog>>
  implements IAuditLog
{
  @Column({
    type: DataType.UUID,
    primaryKey: true,
    allowNull: false,
    defaultValue: DataType.UUIDV4,
  })
  id: CreationOptional<string>;

  @Column({ type: DataType.TEXT, allowNull: false })
  action: AuditLogAction;

  @Column({ type: DataType.SMALLINT, allowNull: false })
  entityType: AuditLogEntityType;

  @Column({ type: DataType.STRING, allowNull: false })
  entityId: string;

  @Column({ type: DataType.UUID, allowNull: false })
  requestId: string;

  @Column({ type: DataType.DATE, allowNull: false })
  timestamp: Date;

  @CreatedAt
  createdAt: CreationOptional<Date>;

  @UpdatedAt
  updatedAt: CreationOptional<Date>;
}
