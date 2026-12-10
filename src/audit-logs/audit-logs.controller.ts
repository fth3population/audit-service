import { Controller, Get, Query } from '@nestjs/common';
import { AuditLogsService } from './audit-logs.service';
import { IAuditLog } from './interfaces/audit-log.interface';
import { GetLogsByFilterReqDto } from './dto/get-logs-by-filter.dto';

@Controller('audit')
export class AuditLogsController {
  constructor(private readonly auditLogsService: AuditLogsService) {}

  @Get('logs')
  async getLogsByFilter(
    @Query() getLogsByFilterReqDto: GetLogsByFilterReqDto,
  ): Promise<IAuditLog[]> {
    return this.auditLogsService.getLogsByFilter(getLogsByFilterReqDto);
  }
}
