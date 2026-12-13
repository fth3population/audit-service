import { join } from 'path';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigType } from '@nestjs/config';
import { appConfig, grpcConfig } from './configuration/configs';
import { Transport } from '@nestjs/microservices';
import { ValidationPipe } from '@nestjs/common';
import { Logger, registerMicroserviceLogging } from 'nestjs-pino';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  app.useLogger(app.get(Logger));

  const { port: httpPort } = app.get<ConfigType<typeof appConfig>>(
    appConfig.KEY,
  );
  const { host: grpcHost, port: grpcPort } = app.get<
    ConfigType<typeof grpcConfig>
  >(grpcConfig.KEY);

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  const grpc = app.connectMicroservice(
    {
      transport: Transport.GRPC,
      options: {
        package: 'audit',
        protoPath: join(__dirname, 'proto/audit.proto'),
        url: `${grpcHost}:${grpcPort}`,
        loader: { enums: String, longs: String, defaults: true },
      },
    },
    { deferInitialization: true },
  );
  registerMicroserviceLogging(grpc);

  await app.startAllMicroservices();
  await app.listen(httpPort);
}
bootstrap();
