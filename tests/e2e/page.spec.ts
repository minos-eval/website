import { expect, test } from '@playwright/test';
import { LINKEDIN_URL, content } from '../../src/content/site';

const pages = [
  { path: '/', locale: 'en' },
  { path: '/tr', locale: 'tr' },
] as const;

for (const { path, locale } of pages) {
  const c = content[locale];

  test(`header lists the sections in order on ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('header nav a')).toHaveText(c.nav.map((n) => n.label));
    for (const n of c.nav) await expect(page.locator(`#${n.id}`)).toHaveCount(1);
  });

  test(`contact links to LinkedIn on ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('#contact .cta-main')).toHaveAttribute('href', LINKEDIN_URL);
  });

  test(`demo runs a case and shows the verdict on ${path}`, async ({ page }) => {
    await page.goto(path);
    await page.locator('.demo').scrollIntoViewIfNeeded();
    await page.getByRole('button', { name: c.demo.run }).click();
    await expect(page.locator('.stamp')).not.toHaveClass(/wait/);
    await page.getByRole('button', { name: c.demo.cases[2].tab }).click();
    await expect(page.locator('.stamp strong')).toHaveText(c.verdict.pass);
  });

  test(`scrolling past the calibration grid shows the corrected count on ${path}`, async ({ page }) => {
    await page.goto(path);
    const count = page.locator('.calg .res b');
    await page.locator('.calg').evaluate((el) => scrollTo(0, scrollY + el.getBoundingClientRect().top - innerHeight * 0.8));
    await expect(count).toHaveText('5');
    await page.locator('.calg').evaluate((el) => scrollTo(0, scrollY + el.getBoundingClientRect().top - innerHeight * 0.2));
    await expect(count).toHaveText('1');
  });

  test(`faq has no placeholder answers on ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('#faq details')).toHaveCount(c.faq.items.length);
    await expect(page.locator('#faq .todo')).toHaveCount(0);
  });

  test(`footer shows the copyright on ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('footer')).toContainText(c.credit.copyright);
  });
}

test('theme switch flips the appearance and remembers it', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: content.en.header.toLight }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('language link goes to the other locale', async ({ page }) => {
  await page.goto('/');
  await page.locator('header .lang').click();
  await expect(page).toHaveURL(/\/tr\/?$/);
  await page.locator('header .lang').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});
