import { By, until } from 'selenium-webdriver';
import { expect } from 'chai';
import { createDriver, loginAsQaUser, quitDriver } from './helpers/driver.js';

describe('Submit form flow', function () {
  let driver;

  before(async function () {
    driver = await createDriver();
  });

  after(async function () {
    await quitDriver(driver);
  });

  it('submits the contact form and shows confirmation', async function () {
    await loginAsQaUser(driver);

    await driver.findElement(By.css('[data-testid="nav-form"]')).click();
    await driver.wait(until.elementLocated(By.css('[data-testid="form-panel"]')), 10000);

    await driver.findElement(By.css('[data-testid="form-fullname"]')).sendKeys('Alex Candidate');
    await driver.findElement(By.css('[data-testid="form-email"]')).sendKeys('alex@example.com');
    await driver.findElement(By.css('[data-testid="form-topic"]')).sendKeys('support');
    await driver
      .findElement(By.css('[data-testid="form-message"]'))
      .sendKeys('Please review my Selenium assessment submission.');
    await driver.findElement(By.css('[data-testid="form-submit"]')).click();

    const confirmation = await driver.wait(
      until.elementLocated(By.css('[data-testid="form-confirmation"]')),
      10000
    );
    expect(await confirmation.isDisplayed()).to.equal(true);

    const title = await driver.findElement(By.css('[data-testid="form-confirmation-title"]'));
    expect(await title.getText()).to.include('Message sent');

    const text = await driver.findElement(By.css('[data-testid="form-confirmation-text"]'));
    expect(await text.getText()).to.include('Alex Candidate');
    expect(await text.getText()).to.include('alex@example.com');
  });
});
