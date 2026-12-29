import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export function databaseConfig(): TypeOrmModuleOptions {
  return {
    type: 'postgres',
    url: process.env.DATABASE_URL,
    // Cloud databases need SSL. Certificates are not verified here, which is acceptable for a lab only.
    ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
    autoLoadEntities: true,
    synchronize: true, // creates the tables from the entities (lab use only)
  };
}
