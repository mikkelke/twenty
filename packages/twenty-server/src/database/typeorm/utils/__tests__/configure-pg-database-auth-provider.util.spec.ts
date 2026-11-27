import { Client, defaults } from 'pg';

import { configurePgDatabaseAuthProvider } from 'src/database/typeorm/utils/configure-pg-database-auth-provider.util';

const mockGetToken = jest.fn();

jest.mock('@azure/identity', () => ({
  DefaultAzureCredential: jest.fn().mockImplementation(() => ({
    getToken: mockGetToken,
  })),
}));

const getClientPassword = (client: Client): unknown =>
  (client as unknown as { password: unknown }).password;

describe('configurePgDatabaseAuthProvider', () => {
  const originalPassword = defaults.password;
  const originalPgPassword = process.env.PGPASSWORD;

  beforeEach(() => {
    delete process.env.PGPASSWORD;
    mockGetToken.mockResolvedValue({
      token: 'entra-access-token',
      expiresOnTimestamp: Date.now() + 3600000,
    });
  });

  afterEach(() => {
    defaults.password = originalPassword;

    if (originalPgPassword === undefined) {
      delete process.env.PGPASSWORD;
    } else {
      process.env.PGPASSWORD = originalPgPassword;
    }

    jest.clearAllMocks();
  });

  it('keeps the password from the URL by default', () => {
    configurePgDatabaseAuthProvider(undefined);

    const client = new Client({
      connectionString: 'postgres://twenty:secret@localhost:5432/default',
    });

    expect(getClientPassword(client)).toBe('secret');
    expect(defaults.password).toBe(originalPassword);
  });

  it('leaves pg defaults untouched for the PASSWORD provider', () => {
    configurePgDatabaseAuthProvider('PASSWORD');

    expect(defaults.password).toBe(originalPassword);
  });

  it('gives a connection without a password in its URL an Entra access token', async () => {
    configurePgDatabaseAuthProvider('AZURE_ENTRA');

    const client = new Client({
      connectionString:
        'postgres://twenty-server@example.postgres.database.azure.com:5432/default?sslmode=require',
    });
    const password = getClientPassword(client);

    expect(typeof password).toBe('function');
    await expect((password as () => Promise<string>)()).resolves.toBe(
      'entra-access-token',
    );
    expect(mockGetToken).toHaveBeenCalledWith(
      'https://ossrdbms-aad.database.windows.net/.default',
    );
  });

  it('rejects when no token can be obtained', async () => {
    configurePgDatabaseAuthProvider('AZURE_ENTRA');

    mockGetToken.mockRejectedValueOnce(new Error('identity unavailable'));

    const getPassword = defaults.password as unknown as () => Promise<string>;

    await expect(getPassword()).rejects.toThrow('identity unavailable');
  });

  it('fetches a new token for each connection', async () => {
    configurePgDatabaseAuthProvider('AZURE_ENTRA');

    mockGetToken
      .mockResolvedValueOnce({ token: 'first', expiresOnTimestamp: 0 })
      .mockResolvedValueOnce({ token: 'second', expiresOnTimestamp: 0 });

    const getPassword = defaults.password as unknown as () => Promise<string>;

    await expect(getPassword()).resolves.toBe('first');
    await expect(getPassword()).resolves.toBe('second');
  });

  it('still prefers a password written in the URL', () => {
    configurePgDatabaseAuthProvider('AZURE_ENTRA');

    const client = new Client({
      connectionString: 'postgres://twenty:secret@localhost:5432/default',
    });

    expect(getClientPassword(client)).toBe('secret');
  });
});
