import { chromium } from 'playwright';
import path from 'path';
import fs from 'fs';

(async () => {
  console.log('Launching Chromium...');
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 }
  });

  const consoleErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  let targetUrl = 'http://localhost:3001/';
  console.log(`Navigating to ${targetUrl}...`);

  try {
    await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 10000 });
  } catch (err) {
    console.log(`Could not connect to ${targetUrl}: ${err.message}`);
    targetUrl = 'http://localhost:3000/';
    console.log(`Trying fallback URL: ${targetUrl}...`);
    try {
      await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 10000 });
    } catch (fallbackErr) {
      console.log(`Could not connect to ${targetUrl}: ${fallbackErr.message}`);
    }
  }

  // Scroll down smoothly to bottom of page
  console.log('Scrolling to bottom of page...');
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 100;
      const timer = setInterval(() => {
        const scrollHeight = document.body.scrollHeight;
        window.scrollBy(0, distance);
        totalHeight += distance;
        if (totalHeight >= scrollHeight) {
          clearInterval(timer);
          resolve();
        }
      }, 100);
    });
  });

  await page.waitForTimeout(1000);

  // Check for visual breaking or layout issues (overflow, broken images)
  const layoutAudit = await page.evaluate(() => {
    const images = Array.from(document.querySelectorAll('img'));
    const brokenImages = images.filter(img => !img.complete || img.naturalWidth === 0).map(img => img.src);

    const elements = Array.from(document.querySelectorAll('*'));
    const horizontalOverflows = [];
    const docWidth = document.documentElement.clientWidth;

    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.right > docWidth + 5 && rect.width > 0) {
        horizontalOverflows.push({
          tagName: el.tagName,
          className: el.className,
          right: rect.right,
          docWidth
        });
      }
    });

    return {
      totalImages: images.length,
      brokenImages,
      hasHorizontalOverflow: horizontalOverflows.length > 0,
      overflowingElementsCount: horizontalOverflows.length
    };
  });

  console.log('Layout audit result:', JSON.stringify(layoutAudit, null, 2));
  console.log('Console errors found:', consoleErrors);

  // Take screenshot of main section / full page
  const localScreenshotPath = path.resolve('dashboard-snap.png');
  const artifactDir = 'C:/Users/Qasim/.gemini/antigravity-ide/brain/6e521b7b-4042-4b79-8ae2-2662df7d4d20';
  const artifactScreenshotPath = path.join(artifactDir, 'main_section.png');

  console.log('Taking full page screenshot...');
  await page.screenshot({ path: localScreenshotPath, fullPage: true });

  if (fs.existsSync(artifactDir)) {
    fs.copyFileSync(localScreenshotPath, artifactScreenshotPath);
    console.log(`Copied screenshot to artifact directory: ${artifactScreenshotPath}`);
  }

  await browser.close();
  console.log('Browser closed cleanly.');
})();
