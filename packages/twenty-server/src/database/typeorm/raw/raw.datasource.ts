import { config } from 'dotenv';
import { DataSource, type DataSourceOptions } from 'typeorm';

import { configurePgDatabaseAuthProvider } from 'src/database/typeorm/utils/configure-pg-database-auth-provider.util';
config({
  path: process.env.NODE_ENV === 'test' ? '.env.test' : '.env',
  override: true,
});

configurePgDatabaseAuthProvider(process.env.PG_DATABASE_AUTH_PROVIDER);

const typeORMRawModuleOptions: DataSourceOptions = {
  url: process.env.PG_DATABASE_URL,
  type: 'postgres',
  logging: ['error'],
  ssl:
    process.env.PG_SSL_ALLOW_SELF_SIGNED === 'true'
      ? {
          rejectUnauthorized: false,
        }
      : undefined,
};

export const rawDataSource = new DataSource(typeORMRawModuleOptions);
