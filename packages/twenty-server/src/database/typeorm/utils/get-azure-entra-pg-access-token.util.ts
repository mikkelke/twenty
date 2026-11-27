import { type TokenCredential } from '@azure/identity';
import { isDefined } from 'twenty-shared/utils';

const AZURE_ENTRA_PG_SCOPE =
  'https://ossrdbms-aad.database.windows.net/.default';

let credentialPromise: Promise<TokenCredential> | undefined;

export const getAzureEntraPgAccessToken = async (): Promise<string> => {
  credentialPromise ??= import('@azure/identity').then(
    ({ DefaultAzureCredential }) => new DefaultAzureCredential(),
  );

  const credential = await credentialPromise;
  const accessToken = await credential.getToken(AZURE_ENTRA_PG_SCOPE);

  if (!isDefined(accessToken)) {
    throw new Error('No Microsoft Entra access token for PostgreSQL');
  }

  return accessToken.token;
};
