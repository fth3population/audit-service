import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AuditLogsService } from './audit-logs.service';
import { IAuditLog } from './interfaces/audit-log.interface';
import { GetLogsByFilterReqDto } from './dto/get-logs-by-filter.dto';
import { AuthGuard } from '../shared/guards/auth.guard';

@Controller('audit')
@UseGuards(AuthGuard)
export class AuditLogsController {
  constructor(private readonly auditLogsService: AuditLogsService) {}

  @Get('logs')
  async getLogsByFilter(
    @Query() getLogsByFilterReqDto: GetLogsByFilterReqDto,
  ): Promise<IAuditLog[]> {
    return this.auditLogsService.getLogsByFilter(getLogsByFilterReqDto);
  }
}
