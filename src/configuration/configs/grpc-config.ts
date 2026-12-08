import { registerAs } from '@nestjs/config';
import { z } from 'zod';
import { IGrpcConfig } from '../interfaces';

const grpcSchema = z.object({
  GRPC_PORT: z.coerce.number().int().positive().default(50051),
});

export const grpcConfig = registerAs('grpc-config', (): IGrpcConfig => {
  const validatedEnv = grpcSchema.parse(process.env);

  return {
    port: validatedEnv.GRPC_PORT,
  };
});
