import { AuditLogAction } from '../enums/audit-log-action.enum';
import { AuditLogEntityType } from '../enums/audit-log-entity-type.enum';

export interface IAuditLog {
  id: string;
  action: AuditLogAction;
  entityType: AuditLogEntityType;
  entityId: string;
  requestId: string;
  timestamp: Date;
  createdAt: Date;
  updatedAt: Date;
}
