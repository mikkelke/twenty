import { getAzureEntraPgAccessToken } from 'src/database/typeorm/utils/get-azure-entra-pg-access-token.util';

void getAzureEntraPgAccessToken().then((accessToken) => {
  process.stdout.write(accessToken);
});
