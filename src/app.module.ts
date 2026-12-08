import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { appConfig, dbConfig, grpcConfig } from './configuration/configs';
import { SequelizeModule } from '@nestjs/sequelize';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, grpcConfig, dbConfig],
    }),
    SequelizeModule.forRootAsync(dbConfig.asProvider()),
  ],
})
export class AppModule {}
