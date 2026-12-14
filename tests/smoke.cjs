const { chromium } = require('playwright');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));

  try {
    const base = process.env.BASE_URL || 'http://127.0.0.1:4173';
    const response = await page.goto(base + '/', { waitUntil: 'networkidle' });
    assert.equal(response.status(), 200, 'CityNet ana sayfası HTTP 200 dönmeli');
    assert.equal(await page.locator('.post').count() > 0, true, 'Ana akışta gönderiler görünmeli');

    const posts = await page.locator('.post').count();
    await page.locator('.post-head a.name').first().click();
    await page.waitForFunction(() => location.hash.startsWith('#/'), null, { timeout: 5000 });
    assert.equal(await page.locator('#back').isVisible(), true, 'Profil görünümünde geri düğmesi görünmeli');
    await page.locator('#back').click();
    await page.waitForFunction(() => !location.hash || location.hash === '#/', null, { timeout: 5000 });
    assert.ok(await page.locator('.post').count() > 0, 'Geri dönüşte akış yeniden görünmeli');

    const postsResponse = await page.request.get(base + '/data/gonderiler.json');
    const accountsResponse = await page.request.get(base + '/data/hesaplar.json');
    assert.equal(postsResponse.status(), 200, 'Gönderi JSON kaynağı yüklenmeli');
    assert.equal(accountsResponse.status(), 200, 'Hesap JSON kaynağı yüklenmeli');
    const postsData = await postsResponse.json();
    const accountsData = await accountsResponse.json();
    assert.ok(Array.isArray(postsData) && postsData.length >= posts, 'Gönderi verisi geçerli bir dizi olmalı');
    assert.ok(Array.isArray(accountsData) && accountsData.length > 0, 'Hesap verisi geçerli ve boş olmayan bir dizi olmalı');

    assert.deepEqual(errors, [], 'Tarayıcıda yakalanmamış JavaScript hatası olmamalı');
    console.log('PASS CityNet: akış, profil gezinmesi, geri dönüş ve JSON veri kaynakları.');
  } finally {
    await context.close();
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
