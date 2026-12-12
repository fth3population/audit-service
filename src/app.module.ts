import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { appConfig, dbConfig, grpcConfig } from './configuration/configs';
import { SequelizeModule } from '@nestjs/sequelize';
import { LoggerModule } from 'nestjs-pino';
import { AuditLogsModule } from './audit-logs/audit-logs.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, grpcConfig, dbConfig],
    }),
    LoggerModule.forRoot({ forRoutes: [] }),
    SequelizeModule.forRootAsync(dbConfig.asProvider()),
    AuditLogsModule,
  ],
})
export class AppModule {}
