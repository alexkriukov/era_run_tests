import { test as base } from '@playwright/test';
import { PlatformPage } from 'src/pages/PlatformPage';

type Pages = {
  platformPage: PlatformPage;
};

export const test = base.extend<Pages>({
  platformPage: async ({ page }, use) => {
    const p = new PlatformPage(page,'/en');
    await use(p);
  }
});

export const expect = test.expect;
