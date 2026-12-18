
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({
    headless: false
  });

  const page = await browser.newPage();

  try {
    await page.goto(
      'https://www.flipkart.com/search?q=iphone&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=on&as=off',
      { waitUntil: 'domcontentloaded', timeout: 60000 }
    );

    // Wait for product results
    await page.locator('div[data-id]').first().waitFor({
      state: 'visible',
      timeout: 20000
    });

    // Extract all visible product details
    const products = await page.locator('div[data-id]').evaluateAll(cards => {
      return cards.map(card => {
        const getText = selector =>
          card.querySelector(selector)?.innerText?.trim() || 'N/A';

        const link = card.querySelector('a[href*="/p/"]');

        return {
          name: getText('.KzDlHZ, .wjcEIp'),
          price: getText('.Nx9bqj'),
          originalPrice: getText('.yRaY8j, .cN1yYO'),
          discount: getText('.UkUFwK'),
          rating: getText('.XQDdHH'),
          reviews: getText('.Wphh3N'),
          link: link
            ? new URL(link.getAttribute('href'), window.location.href).href
            : 'N/A'
        };
      }).filter(product => product.name !== 'N/A');
    });

    // Display all products
    console.log('Total Products:', products.length);
    console.table(products);

    // Display each product in detail
    products.forEach((product, index) => {
      console.log(`\nProduct ${index + 1}`);
      console.log('Name:', product.name);
      console.log('Price:', product.price);
      console.log('Original Price:', product.originalPrice);
      console.log('Discount:', product.discount);
      console.log('Rating:', product.rating);
      console.log('Reviews:', product.reviews);
      console.log('Link:', product.link);
    });

  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await browser.close();
  }
})();
