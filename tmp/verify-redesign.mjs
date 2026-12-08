import { chromium } from 'playwright';

async function run() {
  const browser = await chromium.launch();
  
  // Test Mobile (390 x 844)
  const contextMobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await contextMobile.newPage();
  
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  await page.screenshot({ path: '/tmp/mobile-zen-default.png' });
  console.log('1. Mobile default captured');

  // Test Time Signature modal
  await page.click('button:has-text("Tempo")');
  await page.waitForTimeout(300);
  await page.screenshot({ path: '/tmp/mobile-zen-modal.png' });
  console.log('2. TS Modal captured');

  // Close TS modal with close button
  await page.click('button[aria-label="Chiudi"]');
  await page.waitForTimeout(300);

  // Toggle ACCELERATION ON
  await page.click('button:has-text("Accelerazione")');
  await page.waitForTimeout(300);
  await page.screenshot({ path: '/tmp/mobile-zen-accel.png' });
  console.log('3. Accel ON captured');

  // Click Play
  const playBtn = page.locator('button[aria-label="Avvia metronomo"]');
  console.log('Play button visible:', await playBtn.isVisible());
  await playBtn.click();
  await page.waitForTimeout(600);
  await page.screenshot({ path: '/tmp/mobile-zen-playing.png' });
  console.log('4. Playing captured');

  await browser.close();
  console.log('Verification done');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
