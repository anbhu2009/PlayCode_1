const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  await page.goto('https://www.flipkart.com/');
  const searchBox = page.getByRole('textbox', {
    name: 'Search for Products, Brands and More'
  });
  await searchBox.fill('iPhone');
  
  await searchBox.press('Enter');

  const data = await page.locator('.KzDlHZ, .wjcEIp').first().innerText();
  const price = await page.locator('.Nx9bqj').first().innerText();

  console.log('Product Name:', data, '= Price:', price);

  await browser.close();
})();
