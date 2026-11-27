import { type PG_DATABASE_AUTH_PROVIDER } from 'src/database/typeorm/constants/pg-database-auth-provider.constant';

export type PgDatabaseAuthProvider =
  (typeof PG_DATABASE_AUTH_PROVIDER)[keyof typeof PG_DATABASE_AUTH_PROVIDER];
