import { timingSafeEqual } from 'crypto';
import { Metadata } from '@grpc/grpc-js';
import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
} from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { Request } from 'express';
import { appConfig, grpcConfig } from '../../configuration/configs';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    @Inject(appConfig.KEY)
    private readonly httpConfigToken: ConfigType<typeof appConfig>,
    @Inject(grpcConfig.KEY)
    private readonly grpcConfigToken: ConfigType<typeof grpcConfig>,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    if (context.getType() === 'rpc') {
      const metadata = context.switchToRpc().getContext<Metadata>();
      const apiKey = metadata.get('x-api-key')[0]?.toString();

      return this.matches(apiKey, this.grpcConfigToken.apiKey);
    }

    const request = context.switchToHttp().getRequest<Request>();
    return this.matches(
      request.headers['x-api-key'],
      this.httpConfigToken.apiKey,
    );
  }

  private matches(received: unknown, expected: string): boolean {
    if (typeof received !== 'string') {
      return false;
    }

    const receivedKey = Buffer.from(received);
    const expectedKey = Buffer.from(expected);

    return (
      receivedKey.length === expectedKey.length &&
      timingSafeEqual(receivedKey, expectedKey)
    );
  }
}
