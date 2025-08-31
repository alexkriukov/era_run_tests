import { Locator, type Page, test } from '@playwright/test'
import { BasePage } from './BasePage'
import { priceStandart, pricePro } from 'src/const/price'


/**
 * @class PlatformPage
 * @extends PlatformPage
 * @description Extends the {@link BasePage} to provide functionalities specific to web pages.
 * This class includes common elements like a header, handles URL construction, and
 * offers methods for managing dynamic page widgets and interactions like scrolling.
 *
 * @category PageObject
 */
export class PlatformPage extends BasePage {
  public pathToPage: string
  public trainingsBtn: Locator
  public trainingProgramsBtn: Locator
  public pricingTableStandart: Locator
  public pricingTablePro: Locator
  public standartPrice: Locator
  public proPrice: Locator

  /**
   * @constructor
   * @param {Page} page - The current Playwright Page object instance.
   * @param {string} pathToPage - The partial URL path for this specific web page.
   */
  constructor(page: Page, pathToPage: string) {
    super(page)
    this.pathToPage = pathToPage
    this.trainingsBtn = this.page.locator('#menu-english-menu a[href="https://era.run/en/trainings/"]')
    this.trainingProgramsBtn = this.page.locator('#menu-english-menu a[href="https://era.run/en/trainings/training-programs/"]')
    this.pricingTableStandart = this.page.locator('.et_pb_pricing_table_0')
    this.pricingTablePro = this.page.locator('.et_pb_pricing_table_1')
    this.standartPrice = this.pricingTableStandart.locator('span.et_pb_sum');
    this.proPrice = this.pricingTablePro.locator('span.et_pb_sum');
  }

  public async open(): Promise<void> {
    await test.step(`Opening the main page`, async () => {
      await this.page.goto(`/en`)
    })
  }

  /**
   * Asserts that the text content of a given locator contains the expected text.
   * @param locator - The Playwright Locator object representing the element to check.
   * @param expectedText - The text expected to be contained within the element's text content.
   */
  public async expectTextContains(locator: Locator, expectedText: string): Promise<void> {
    await test.expect(locator).toContainText(expectedText)
  }

  /**
   * @method openTrainingPrograms
   * @description Clicks on the Training Programs button to navigate to the Training Programs page.
   * @returns {Promise<void>} A promise that resolves when the click action is complete.
   */
  public async openTrainingPrograms(): Promise<void> {
    await test.step('Opening the Training Programs page', async () => {
      await this.hoverElement(this.trainingsBtn)
      await this.elementIsVisible(this.trainingProgramsBtn)
      await this.hoverElement(this.trainingProgramsBtn)
      await this.elementIsVisible(this.trainingProgramsBtn)
      await this.clickElement(this.trainingProgramsBtn)
      await this.expectUrlContains('training-programs')
    })
  }

  public async checkPricing(): Promise<void> {
    await test.step('Check pricing tables', async () => {
      await this.pricingTableStandart.scrollIntoViewIfNeeded()
      await this.elementIsVisible(this.pricingTableStandart)
      await this.elementIsVisible(this.pricingTablePro)
      await this.expectTextContains(this.standartPrice, priceStandart)
      await this.expectTextContains(this.proPrice, pricePro)
    })
  }
}