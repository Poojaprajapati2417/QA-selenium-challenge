import { By, until } from 'selenium-webdriver';
import { expect } from 'chai';
import { createDriver, loginAsQaUser, quitDriver } from './helpers/driver.js';

describe('Add item flow', function () {
  let driver;

  before(async function () {
    driver = await createDriver();
  });

  after(async function () {
    await quitDriver(driver);
  });

  it('adds an item to the list and shows it', async function () {
    await loginAsQaUser(driver);

    await driver.findElement(By.css('[data-testid="nav-items"]')).click();
    await driver.wait(until.elementLocated(By.css('[data-testid="items-panel"]')), 10000);

    const itemName = 'Wireless Mouse';
    await driver.findElement(By.css('[data-testid="item-name-input"]')).sendKeys(itemName);
    await driver.findElement(By.css('[data-testid="add-item-button"]')).click();

    const item = await driver.wait(
      until.elementLocated(By.css(`[data-testid="item-name-${itemName}"]`)),
      10000
    );
    expect(await item.isDisplayed()).to.equal(true);
    expect(await item.getText()).to.equal(itemName);

    const count = await driver.findElement(By.css('[data-testid="items-count"]'));
    expect(await count.getText()).to.include('1 item');
  });
});
