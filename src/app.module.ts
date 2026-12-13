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
    LoggerModule.forRoot({
      pinoHttp: {
        serializers: {
          req: (req) => ({ method: req.method, url: req.url }),
          res: (res) => ({ statusCode: res.statusCode }),
        },
      },
      microservice: true,
    }),
    SequelizeModule.forRootAsync(dbConfig.asProvider()),
    AuditLogsModule,
  ],
})
export class AppModule {}
