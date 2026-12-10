import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { AuditLog } from './models/audit-log.model';
import { AuditLogsController } from './audit-logs.controller';
import { AuditLogsService } from './audit-logs.service';
import { AuditLogsProvider } from './audit-logs.provider';
import { AuditLogsRpcController } from './audit-logs.rpc.controller';

@Module({
  imports: [SequelizeModule.forFeature([AuditLog])],
  controllers: [AuditLogsController, AuditLogsRpcController],
  providers: [AuditLogsService, AuditLogsProvider],
})
export class AuditLogsModule {}
