import { AuditLogAction, AuditLogEntityType } from './interfaces/enums';

export const ACTION_MAP: Record<string, AuditLogAction> = {
  AUDIT_LOG_ACTION_USER_CREATED: AuditLogAction.UserCreated,
  AUDIT_LOG_ACTION_USER_UPDATED: AuditLogAction.UserUpdated,
  AUDIT_LOG_ACTION_USER_DELETED: AuditLogAction.UserDeleted,
};

export const ENTITY_TYPE_MAP: Record<string, AuditLogEntityType> = {
  AUDIT_LOG_ENTITY_TYPE_USER: AuditLogEntityType.User,
};
