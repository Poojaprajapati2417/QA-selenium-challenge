import { Builder, By, until } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';

const DEFAULT_BASE_URL = 'http://127.0.0.1:5173';

export function getBaseUrl() {
  return (
    process.env.BASE_URL ||
    process.env.SELENIUM_BASE_URL ||
    DEFAULT_BASE_URL
  );
}

export function isHeadless() {
  return process.env.HEADLESS === 'true' || process.env.CI === '1';
}

/**
 * Creates a Chrome WebDriver with explicit Chrome/Chromedriver paths (CI-friendly).
 */
export async function createDriver() {
  const options = new chrome.Options();
  if (isHeadless()) {
    options.addArguments('--headless=new');
  }
  options.addArguments(
    '--window-size=1280,800',
    '--disable-gpu',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--user-data-dir=/tmp/chrome-selenium-' + process.pid
  );
  // Real Chromium binary (NOT /snap/bin/chromium — that is only a snap launcher)
  const chromeBin =
    process.env.CHROME_BIN ||
    '/snap/chromium/current/usr/lib/chromium-browser/chrome';
  options.setChromeBinaryPath(chromeBin);
  const chromedriverPath =
    process.env.CHROMEDRIVER_PATH ||
    '/snap/chromium/current/usr/lib/chromium-browser/chromedriver';
  const service = new chrome.ServiceBuilder(chromedriverPath);
  const driver = await new Builder()
    .forBrowser('chrome')
    .setChromeOptions(options)
    .setChromeService(service)
    .build();
  return driver;
}

export async function openApp(driver) {
  await driver.get(getBaseUrl());
  await driver.wait(until.elementLocated(By.css('[data-testid="app-root"]')), 15000);
}

export async function loginAsQaUser(driver) {
  await openApp(driver);
  await driver.findElement(By.css('[data-testid="login-username"]')).sendKeys('qa_user');
  await driver.findElement(By.css('[data-testid="login-password"]')).sendKeys('selenium123');
  await driver.findElement(By.css('[data-testid="login-submit"]')).click();
  await driver.wait(until.elementLocated(By.css('[data-testid="dashboard-panel"]')), 10000);
}

export async function quitDriver(driver) {
  if (driver) {
    await driver.quit();
  }
}
