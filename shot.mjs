import { chromium } from 'playwright';
const b = await chromium.launch({ args: ['--disable-gpu-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const base = 'http://127.0.0.1:8899';
// desktop
let p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
await p.goto(base + '/', { waitUntil: 'networkidle' });
await p.waitForTimeout(1400);
await p.screenshot({ path: '/tmp/shot-desk.png' });
// desktop scrolled a touch (seam check on scroll)
await p.evaluate(() => window.scrollTo(0, 220));
await p.waitForTimeout(700);
await p.screenshot({ path: '/tmp/shot-desk-scroll.png' });
await p.close();
// mobile closed
p = await b.newPage({ viewport: { width: 414, height: 896 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await p.goto(base + '/', { waitUntil: 'networkidle' });
await p.waitForTimeout(1200);
await p.screenshot({ path: '/tmp/shot-mob.png' });
// mobile menu open
await p.click('.am-nav-toggle');
await p.waitForTimeout(600);
await p.screenshot({ path: '/tmp/shot-mob-menu.png' });
await p.close();
await b.close();
