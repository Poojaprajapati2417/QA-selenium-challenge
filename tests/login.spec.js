import { By, until } from 'selenium-webdriver';
import { expect } from 'chai';
import { createDriver, openApp, quitDriver } from './helpers/driver.js';

describe('Login flow', function () {
  let driver;

  before(async function () {
    driver = await createDriver();
  });

  after(async function () {
    await quitDriver(driver);
  });

  it('logs in with valid credentials and shows the dashboard', async function () {
    await openApp(driver);

    await driver.findElement(By.css('[data-testid="login-username"]')).sendKeys('qa_user');
    await driver.findElement(By.css('[data-testid="login-password"]')).sendKeys('selenium123');
    await driver.findElement(By.css('[data-testid="login-submit"]')).click();

    const dashboard = await driver.wait(
      until.elementLocated(By.css('[data-testid="dashboard-panel"]')),
      10000
    );
    expect(await dashboard.isDisplayed()).to.equal(true);

    const success = await driver.findElement(By.css('[data-testid="login-success"]'));
    expect(await success.isDisplayed()).to.equal(true);
    expect(await success.getText()).to.include('Login successful');

    const welcome = await driver.findElement(By.css('[data-testid="welcome-message"]'));
    expect(await welcome.getText()).to.include('qa_user');
  });

  it('shows an error for invalid credentials', async function () {
    await openApp(driver);

    await driver.findElement(By.css('[data-testid="login-username"]')).sendKeys('wrong');
    await driver.findElement(By.css('[data-testid="login-password"]')).sendKeys('wrong');
    await driver.findElement(By.css('[data-testid="login-submit"]')).click();

    const error = await driver.wait(
      until.elementLocated(By.css('[data-testid="login-error"]')),
      10000
    );
    expect(await error.isDisplayed()).to.equal(true);
    expect(await error.getText()).to.match(/invalid/i);
  });
});
