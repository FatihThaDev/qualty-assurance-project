import { test as base, expect, type APIRequestContext } from '@playwright/test';

type Fixtures = {
  authApi: APIRequestContext;
};

export const test = base.extend<Fixtures>({
  // Client that sends the token with every request.
  authApi: async ({ playwright, baseURL }, use) => {
    const api = await playwright.request.newContext({
      baseURL,
      extraHTTPHeaders: {
        Authorization: `token ${process.env.GITEA_TOKEN ?? ''}`,
        Accept: 'application/json',
      },
    });
    await use(api);
    await api.dispose();
  },
});

export { expect };
