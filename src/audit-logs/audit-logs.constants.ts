import { AuditLogAction } from './enums/audit-log-action.enum';
import { AuditLogEntityType } from './enums/audit-log-entity-type.enum';

export const ACTION_MAP: Record<string, AuditLogAction> = {
  AUDIT_LOG_ACTION_USER_CREATED: AuditLogAction.UserCreated,
  AUDIT_LOG_ACTION_USER_UPDATED: AuditLogAction.UserUpdated,
  AUDIT_LOG_ACTION_USER_DELETED: AuditLogAction.UserDeleted,
  AUDIT_LOG_ACTION_USER_VIEWED: AuditLogAction.UserViewed,
  AUDIT_LOG_ACTION_USERS_SEARCHED: AuditLogAction.UsersSearched,
};

export const ENTITY_TYPE_MAP: Record<string, AuditLogEntityType> = {
  AUDIT_LOG_ENTITY_TYPE_USER: AuditLogEntityType.User,
};
