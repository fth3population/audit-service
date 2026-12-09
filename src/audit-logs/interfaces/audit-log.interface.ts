import { AuditLogAction, AuditLogEntityType } from './enums';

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
