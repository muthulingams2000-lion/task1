import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchPage } from '../pages/SearchPage';
import { CategoryPage } from '../pages/CategoryPage';
import { ENV } from '../config/env';

/**
 * Extends Playwright's base `test` with:
 *   1. Page objects, injected as fixtures (homePage, searchPage, categoryPage).
 *   2. An `autoNavigate` fixture that runs automatically ({ auto: true })
 *      before every test and navigates to BASE_URL, so UI specs never need
 *      their own `page.goto()` / `beforeEach` block.
 *
 * Browser/context/page lifecycle (launch + close) is intentionally NOT
 * re-implemented here. Playwright's built-in `page`/`context`/`browser`
 * fixtures — which `base` already provides — handle launching a fresh
 * context per test and tearing it down automatically after. Re-launching
 * manually would conflict with that and spin up a second, unmanaged
 * browser instance. Extending `base` is the correct way to inherit and
 * reuse that lifecycle.
 *
 * Spec files import `test`/`expect` from this file (not '@playwright/test')
 * so this wiring is reusable across the whole UI suite. Adding a future
 * page object is a single new entry below — no spec file changes needed.
 */
type Fixtures = {
  homePage: HomePage;
  searchPage: SearchPage;
  categoryPage: CategoryPage;
  autoNavigate: void;
};

export const test = base.extend<Fixtures>({
  autoNavigate: [
    async ({ page }, use) => {
      await page.goto(ENV.BASE_URL);
      await use();
    },
    { auto: true },
  ],

  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  searchPage: async ({ page }, use) => {
    await use(new SearchPage(page));
  },

  categoryPage: async ({ page }, use) => {
    await use(new CategoryPage(page));
  },
});

export { expect } from '@playwright/test';
