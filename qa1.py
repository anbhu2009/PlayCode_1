const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await browser.newPage();
    await page.goto('https://google.com');

    console.log('Page title:', await page.title());

    await page.getByRole('link', { name: 'More information...' }).click();
    console.log('New URL:', page.url());
  } finally {
    await browser.close();
  }
})();