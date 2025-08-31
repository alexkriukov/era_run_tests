import test, { Locator, type Page, expect } from '@playwright/test'

/**
 * @abstract
 * @class BasePage
 * @description Serves as an abstract base class for all Page Objects in the test suite.
 * It provides common properties and fundamental web interaction methods that are
 * applicable to any web page, streamlining the creation of specific Page Objects.
 *
 * @category PageObject
 */
export abstract class BasePage {
  /**
   * @property {Page} page - The Playwright Page object instance representing the current browser tab.
   * This is the primary interface for interacting with the web page.
   */
  public page: Page

  /**
   * @protected
   * @property {string | undefined} baseUrl - The base URL for the application, typically imported from the Playwright configuration.
   * This is used to construct full URLs when navigating.
   */
  protected baseUrl: string | undefined

  /**
   * @constructor
   * @param {Page} page - The Playwright Page object instance to associate with this Page Object.
   */
  constructor(page: Page) {
    this.page = page // Assigns the base URL from the Playwright configuration.
  }

  /**
   * @abstract
   * @method open
   * @description An abstract method that must be implemented by concrete Page Object classes.
   * This method should contain the logic to navigate to the specific URL of the page.
   * @returns {Promise<void>} A promise that resolves when the page has successfully navigated.
   */
  public abstract open(): Promise<void>

  /**
   * @method waitForLoad
   * @description Waits for a specific selector to appear in the DOM, indicating that the page content has loaded.
   * This is useful for ensuring dynamic content is present before interacting with it.
   * @param {string} selector - The CSS selector of the element to wait for.
   * @param {number} [timeout=10000] - The maximum time in milliseconds to wait for the selector. Defaults to 10000ms.
   * @returns {Promise<void>} A promise that resolves when the selector is found within the timeout.
   */
  public async waitForLoad(selector: string, timeout = 10000): Promise<void> {
    await this.page.waitForSelector(selector, { timeout })
  }

  /**
   * @method expectUrlContains
   * @description Asserts that the current page's URL contains a specific partial string.
   * Useful for verifying navigation or dynamic URL changes.
   * @param {string} partialUrl - The partial URL string expected to be present in the current URL.
   * @returns {Promise<void>} A promise that resolves if the assertion passes.
   */
  public async expectUrlContains(partialUrl: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(partialUrl))
  }

  /**
   * @method getTitle
   * @description Retrieves the title of the current page.
   * @returns {Promise<string>} A promise that resolves with the page's title.
   */
  public async getTitle(): Promise<string> {
    return this.page.title()
  }

  /**
   * @method reload
   * @description Reloads the current page.
   * @returns {Promise<void>} A promise that resolves when the page has finished reloading.
   */
  public async reload(): Promise<void> {
    await this.page.reload()
  }

  /**
   * @method takeScreenshot
   * @description Captures a screenshot of the current page and saves it to the 'screenshots' directory.
   * @param {string} name - The base name for the screenshot file (e.g., 'homepage-error').
   * @returns {Promise<void>} A promise that resolves when the screenshot is saved.
   */
  public async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ path: `screenshots/${name}.png` })
  }

  /**
   * @method hoverElement
   * @description Moves the mouse pointer over the specified element.
   * @param {Locator} locator - The element to hover over.
   * @returns {Promise<void>} A promise that resolves when the hover action is complete.
   */
  public async hoverElement(locator:Locator): Promise<void> {
    await locator.hover()
  }

    /**
   * @method clickElement
   * @description Clicks on the chosen element by left mouse button.
   * @param {Locator} locator - an element for clicking
   * @returns {Promise<void>} A promise that resolves when the screenshot is saved.
   */
  public async clickElement(locator:Locator): Promise<void> {
    await locator.click()
  }

  /**
   * @method elementIsVisible
   * @description Checks if the specified element is visible on the page.
   * @param {Locator} locator - The element to check visibility for.
   * @returns {Promise<void>} A promise that resolves when the element is confirmed visible.
   */
  public async elementIsVisible(locator: Locator): Promise<void> {
    await test.expect(locator).toBeVisible()
  }

  /**
   * Retrieves the text content of a specified element.
   * @param {Locator} locator - The element to get text from.
   * @returns {Promise<string | null>} The text content of the element or null if not found.
   */
  public async getElementText(locator: Locator): Promise<string | null> {
    return locator.textContent()
  }
}