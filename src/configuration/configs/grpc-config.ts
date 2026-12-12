import { registerAs } from '@nestjs/config';
import { z } from 'zod';
import { IGrpcConfig } from '../interfaces';

const grpcSchema = z.object({
  GRPC_HOST: z.string().default('0.0.0.0'),
  GRPC_PORT: z.coerce.number().int().positive().default(50051),
  GRPC_API_KEY: z.string().min(1),
});

export const grpcConfig = registerAs('grpc-config', (): IGrpcConfig => {
  const validatedEnv = grpcSchema.parse(process.env);

  return {
    host: validatedEnv.GRPC_HOST,
    port: validatedEnv.GRPC_PORT,
    apiKey: validatedEnv.GRPC_API_KEY,
  };
});
