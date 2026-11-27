import { test, expect } from '@playwright/test';

test('reveals each theme from the button center to the furthest viewport corner', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'no-preference' });
  await page.goto('/');
  for (const theme of ['dark', 'light']) {
    const toggle = page.locator('.theme-toggle');
    const bounds = (await toggle.boundingBox())!;
    const origin = { x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 };
    await toggle.click();
    await page.waitForFunction(() => document.getAnimations().some(animation =>
      animation instanceof CSSAnimation && animation.animationName === 'theme-reveal'));
    const frames = await page.evaluate(() => {
      const animation = document.getAnimations().find(animation =>
        animation instanceof CSSAnimation && animation.animationName === 'theme-reveal')!;
      animation.pause();
      return (animation.effect as KeyframeEffect).getKeyframes().map(frame => frame.clipPath as string);
    });
    expect(frames[0]).toBe(`circle(0px at ${origin.x}px ${origin.y}px)`);
    const radius = Number(frames[1].match(/circle\(([\d.]+)px/)![1]);
    const viewport = page.viewportSize()!;
    expect(radius).toBeCloseTo(Math.hypot(Math.max(origin.x, viewport.width - origin.x), Math.max(origin.y, viewport.height - origin.y)), 1);
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    await page.evaluate(() => document.getAnimations().forEach(animation => animation.finish()));
    await expect(page.locator('html')).not.toHaveClass(/theme-revealing/);
  }
});

test('respects reduced motion and falls back when view transitions are unavailable', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('.theme-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('html')).not.toHaveClass(/theme-revealing/);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.evaluate(() => Object.defineProperty(document, 'startViewTransition', { value: undefined }));
  await page.locator('.theme-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('html')).not.toHaveClass(/theme-revealing/);
});

test('switches with keyboard, persists across refresh and works on demo pages', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const root = page.locator('html');
  const toggle = page.getByRole('button', { name: '切换到深色模式' });
  await expect(root).toHaveAttribute('data-theme', 'light');
  const lightBackground = await page.locator('body').evaluate(body => getComputedStyle(body).backgroundColor);
  await toggle.focus();
  await toggle.press('Enter');
  await expect(root).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('button', { name: '切换到浅色模式' })).toBeFocused();
  expect(await page.locator('body').evaluate(body => getComputedStyle(body).backgroundColor)).not.toBe(lightBackground);
  await page.reload();
  await expect(root).toHaveAttribute('data-theme', 'dark');
  await page.locator('.project-actions a').first().click();
  await expect(root).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: '切换到浅色模式' }).click();
  await expect(root).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(root).toHaveAttribute('data-theme', 'light');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('follows system changes until a theme is explicitly selected', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: '切换到深色模式' }).click();
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('switching still works when browser storage is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => { throw new Error('Storage unavailable'); };
    Storage.prototype.setItem = () => { throw new Error('Storage unavailable'); };
  });
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await page.getByRole('button', { name: '切换到深色模式' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});
