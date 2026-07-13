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
    // TODO: Candidate — implement this user journey with Selenium WebDriver + Mocha.
    // Change it.skip → it, then: login, navigate, act, and assert visible outcomes with data-testid locators.
  });
});
