import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { SearchLocators } from '../locators/search.locator';

/**
 * Business operations on the Amazon search results page.
 */
export class SearchPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async getResultsCount(): Promise<number> {
    return this.getCount(SearchLocators.resultsContainer);
  }

  async hasResults(): Promise<boolean> {
    return (await this.getResultsCount()) > 0;
  }

  async getAllResultTitles(): Promise<string[]> {
    return this.page.locator(`${SearchLocators.resultsContainer} ${SearchLocators.resultTitle}`).allTextContents();
  }

  /** Business-level assertion: at least one result title contains the expected term. */
  async verifySearchResult(expectedTerm: string): Promise<void> {
    await this.assertVisible(SearchLocators.resultsContainer);

    const titles = await this.getAllResultTitles();
    const matchFound = titles.some((title) => title.toLowerCase().includes(expectedTerm.toLowerCase()));

    if (!matchFound) {
      throw new Error(
        `Expected at least one search result to contain "${expectedTerm}", but none did. ` +
          `Titles found: ${titles.slice(0, 5).join(' | ')}`
      );
    }
  }

  async clickFirstResult(): Promise<void> {
    await this.page.locator(SearchLocators.resultTitleLink).first().click();
  }
}
