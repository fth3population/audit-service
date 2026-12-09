import { Injectable } from '@nestjs/common';
import { AuditLogsProvider } from './audit-logs.provider';

@Injectable()
export class AuditLogsService {
  constructor(private readonly auditLogsProvider: AuditLogsProvider) {}
}
