import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { AuditLog } from './models/audit-log.model';
import { IAuditLog } from './interfaces/audit-log.interface';
import { GetLogsByFilterReqDto } from './dto/get-logs-by-filter.dto';
import { Op, WhereOptions } from 'sequelize';
import { CreateLogDto } from './dto/create-log.dto';

@Injectable()
export class AuditLogsProvider {
  constructor(
    @InjectModel(AuditLog) private readonly auditLogModel: typeof AuditLog,
  ) {}

  async createOne(createLogDto: CreateLogDto): Promise<IAuditLog> {
    return this.auditLogModel.create(createLogDto);
  }

  async findByFilter({
    page = 1,
    limit = 20,
    entityType,
    action,
    timestampFrom,
    timestampTo,
  }: GetLogsByFilterReqDto): Promise<IAuditLog[]> {
    const where: WhereOptions<IAuditLog> = {};

    if (entityType) {
      where['entityType'] = entityType;
    }

    if (action) {
      where['action'] = action;
    }

    if (timestampFrom || timestampTo) {
      const range: { [Op.gte]?: Date; [Op.lte]?: Date } = {};

      if (timestampFrom) {
        range[Op.gte] = timestampFrom;
      }

      if (timestampTo) {
        range[Op.lte] = timestampTo;
      }

      where['timestamp'] = range;
    }

    return this.auditLogModel.findAll({
      where,
      limit,
      offset: (page - 1) * limit,
      order: [
        ['timestamp', 'DESC'],
        ['id', 'ASC'],
      ],
    });
  }
}
