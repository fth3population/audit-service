import { Controller, UseFilters, UseGuards, UsePipes } from '@nestjs/common';
import { AuditLogsService } from './audit-logs.service';
import { Ctx, GrpcMethod, Payload } from '@nestjs/microservices';
import { CreateLogReqDto } from './dto/create-log.dto';
import { Metadata } from '@grpc/grpc-js';
import { GrpcValidationPipe } from '../shared/pipes/grpc-validation.pipe';
import { GrpcExceptionFilter } from '../shared/exception-filters/grpc-exception.filter';
import { AuthGuard } from '../shared/guards/auth.guard';

@Controller()
@UseGuards(AuthGuard)
@UseFilters(GrpcExceptionFilter)
@UsePipes(GrpcValidationPipe)
export class AuditLogsRpcController {
  constructor(private readonly auditLogsService: AuditLogsService) {}

  @GrpcMethod('AuditService', 'Ping')
  async ping(): Promise<void> {
    return;
  }

  @GrpcMethod('AuditService', 'CreateLog')
  async createLog(
    @Payload() createLogReqDto: CreateLogReqDto,
    @Ctx() meta: Metadata,
  ): Promise<void> {
    const requestId = meta.get('x-request-id')[0]?.toString();
    return this.auditLogsService.createLog({ ...createLogReqDto, requestId });
  }
}
