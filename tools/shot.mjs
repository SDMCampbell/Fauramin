// Shared headless-Chrome helper with real GPU. Each caller gets its own server port + browser, so agents never collide.
// import { open } from '../tools/shot.mjs'; const h = await open('/dev/soil.html', {width:1280,height:800}); await h.page...; await h.close();
import { chromium } from 'playwright-core';
import { serve } from './serve.mjs';
export async function open(url = '/', { width = 1280, height = 800, mobile = false } = {}) {
  const s = await serve(0);
  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--mute-audio', '--autoplay-policy=no-user-gesture-required'] });
  const ctx = await browser.newContext({ viewport: { width, height }, hasTouch: mobile, isMobile: mobile, deviceScaleFactor: 1 });
  const page = await ctx.newPage(); const errors = [];
  page.on('pageerror', (e) => errors.push(String(e))); page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.text()); });
  await page.goto(s.url + url);
  return { page, browser, ctx, errors, url: s.url, close: async () => { await browser.close(); s.srv.close(); s.srv.closeAllConnections?.(); } };
}
