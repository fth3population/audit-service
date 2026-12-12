import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { AuditLogsProvider } from './audit-logs.provider';
import { CreateLogDto } from './dto/create-log.dto';
import { isUUID } from 'class-validator';
import { GetLogsByFilterReqDto } from './dto/get-logs-by-filter.dto';
import { IAuditLog } from './interfaces/audit-log.interface';
import { InvalidArgumentException } from '../common/exceptions/invalid-argument.exception';

@Injectable()
export class AuditLogsService {
  private readonly logger = new Logger(AuditLogsService.name);

  constructor(private readonly auditLogsProvider: AuditLogsProvider) {}

  async createLog(createLogDto: CreateLogDto): Promise<void> {
    const { requestId, entityType, entityId } = createLogDto;

    try {
      if (!requestId || !isUUID(requestId)) {
        throw new InvalidArgumentException(
          'x-request-id metadata must be a valid UUID',
        );
      }

      await this.auditLogsProvider.createOne(createLogDto);

      this.logger.log(
        { correlationId: requestId },
        `Successfully created audit log for entityType: ${entityType} and entityId: ${entityId}`,
      );
    } catch (error) {
      this.logger.error(
        { correlationId: requestId },
        `An error occurred while trying to create log: ${error.message}`,
      );
      throw error;
    }
  }

  async getLogsByFilter(
    getLogsByFilterReqDto: GetLogsByFilterReqDto,
  ): Promise<IAuditLog[]> {
    try {
      const { timestampFrom, timestampTo } = getLogsByFilterReqDto;
      if (timestampFrom && timestampTo && timestampFrom > timestampTo) {
        throw new BadRequestException(
          'timestampFrom must be on or before timestampTo',
        );
      }

      return await this.auditLogsProvider.findByFilter(getLogsByFilterReqDto);
    } catch (error) {
      this.logger.error(
        `An error occurred while getting logs: ${error.message}`,
      );
      throw error;
    }
  }
}
