export enum AuditLogAction {
  UserCreated = 'user_created',
  UserUpdated = 'user_updated',
  UserDeleted = 'user_deleted',
  UserViewed = 'user_viewed',
  UsersSearched = 'users_searched',
}

export enum AuditLogEntityType {
  User = 1,
}
