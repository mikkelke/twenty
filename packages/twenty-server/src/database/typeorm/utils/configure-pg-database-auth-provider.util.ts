import { defaults } from 'pg';

import { PG_DATABASE_AUTH_PROVIDER } from 'src/database/typeorm/constants/pg-database-auth-provider.constant';
import { getAzureEntraPgAccessToken } from 'src/database/typeorm/utils/get-azure-entra-pg-access-token.util';

// A password option is overridden by the one parsed from the connection URL, even an empty one,
// so the token goes in pg's defaults, which pg calls for each new connection without a password
export const configurePgDatabaseAuthProvider = (
  authProvider: string | undefined,
): void => {
  if (authProvider !== PG_DATABASE_AUTH_PROVIDER.AZURE_ENTRA) {
    return;
  }

  Object.assign(defaults, { password: getAzureEntraPgAccessToken });
};
