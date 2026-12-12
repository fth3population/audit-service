import { registerAs } from '@nestjs/config';
import { z } from 'zod';
import { IAppConfig } from '../interfaces';

const appSchema = z.object({
  HTTP_PORT: z.coerce.number().int().positive().default(3001),
  API_KEY: z.string().min(1),
});

export const appConfig = registerAs('app-config', (): IAppConfig => {
  const validatedEnv = appSchema.parse(process.env);

  return {
    port: validatedEnv.HTTP_PORT,
    apiKey: validatedEnv.API_KEY,
  };
});
