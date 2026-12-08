import { chromium } from 'playwright';

async function run() {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 393, height: 800 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.screenshot({ path: '/tmp/mobile_initial.png' });
  console.log('1. Mobile initial screenshot captured');

  // Test Time Signature modal
  await page.click('button:has-text("T.S.")');
  await page.waitForTimeout(300);
  await page.screenshot({ path: '/tmp/mobile_ts_modal.png' });
  console.log('2. TS modal screenshot captured');

  // Close TS modal with X
  await page.click('button[aria-label="Close"]');
  await page.waitForTimeout(300);

  // Toggle ACCELERATION ON
  await page.click('button:has-text("ACCELERATION")');
  await page.waitForTimeout(300);
  await page.screenshot({ path: '/tmp/mobile_accel_on.png' });
  console.log('3. Accel ON screenshot captured');

  // Check Play button visibility and position
  const playBtn = page.locator('button[aria-label="Play"]');
  const isVisible = await playBtn.isVisible();
  console.log('4. Play button is visible:', isVisible);

  // Click Play
  await playBtn.click();
  await page.waitForTimeout(400);

  const pauseBtn = page.locator('button[aria-label="Pause"]');
  const isPlaying = await pauseBtn.isVisible();
  console.log('5. Playing state confirmed (Pause button visible):', isPlaying);

  await browser.close();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
