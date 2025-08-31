import { test, expect } from '../fixtures/page';
import * as allure from 'allure-js-commons';

test('Check tariffs on English page', async ({ platformPage }) => {
  await allure.epic('era.run');
  await allure.feature('Basic flows');
  await allure.severity('critical');

  await test.step('Open the page in English', async () => {
    await platformPage.open()
  })

  await test.step('Go to the training programs page', async () => {
    await platformPage.openTrainingPrograms()
  })

  await test.step('Check online programs', async () => {
    await platformPage.checkPricing()
  })
})