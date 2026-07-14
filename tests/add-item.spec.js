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

  it.skip('adds an item to the list and shows it', async function () {
    // TODO: Log in, navigate to the items page, and add a new item.
    // TODO: Wait for the new item row to appear before asserting — use explicit waits
    // (driver.wait + until), not hardcoded driver.sleep() or fixed delays.
    // TODO: Assert the item name is visible and the items count updates.
  });
});
