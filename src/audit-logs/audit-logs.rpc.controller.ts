import { Controller, UseFilters, UsePipes } from '@nestjs/common';
import { AuditLogsService } from './audit-logs.service';
import { GrpcMethod } from '@nestjs/microservices';
import { CreateLogReqDto } from './dto/create-log.dto';
import { Metadata } from '@grpc/grpc-js';
import { GrpcValidationPipe } from '../shared/pipes/grpc-validation.pipe';
import { GrpcExceptionFilter } from '../shared/exception-filters/grpc-exception.filter';

@Controller()
@UseFilters(GrpcExceptionFilter)
@UsePipes(GrpcValidationPipe)
export class AuditLogsRpcController {
  constructor(private readonly auditLogsService: AuditLogsService) {}

  @GrpcMethod('AuditService', 'CreateLog')
  async createLog(
    createLogReqDto: CreateLogReqDto,
    meta: Metadata,
  ): Promise<void> {
    const requestId = meta.get('x-request-id')[0]?.toString();
    return this.auditLogsService.createLog({ ...createLogReqDto, requestId });
  }

  @GrpcMethod('AuditService', 'Ping')
  async ping(): Promise<void> {
    return;
  }
}
