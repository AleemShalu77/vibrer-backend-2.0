import { registerAs } from '@nestjs/config';

export const mongoConfig = registerAs('mongodb', () => ({
  uri: process.env.MONGODB_URI,
}));

export const pgConfig = registerAs('postgres', () => ({
  host: process.env.PG_HOST,
  port: parseInt(process.env.PG_PORT || '5432', 10),
  username: process.env.PG_USER,
  password: process.env.PG_PASSWORD,
  database: process.env.PG_DATABASE,
}));
