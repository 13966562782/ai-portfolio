import { test, expect } from '@playwright/test';
import projects from '../src/data/projects.json';

test('preserves project filtering, modal, workflow and skills interactions', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { name: '王宇畅', exact: true })).toBeVisible();
  await expect(page.locator('#projects-grid .card')).toHaveCount(5);
  await page.getByRole('button', { name: '医疗', exact: true }).click();
  await expect(page.locator('#projects-grid .card')).toHaveCount(2);
  const detailButton = page.getByRole('button', { name: `查看项目详情：${projects[0].title}`, exact: true });
  await detailButton.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('dialog').getByRole('heading', { name: projects[0].title })).toBeVisible();
  await expect(page.getByRole('dialog').locator('img')).toHaveJSProperty('naturalWidth', 470);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(detailButton).toBeFocused();
  await page.getByRole('button', { name: '业务工具', exact: true }).click();
  await expect(page.locator('#step-title')).toContainText('调用工具');
  await page.getByRole('button', { name: '下一步 →', exact: true }).click();
  await expect(page.locator('#step-desc')).toContainText('已发货');
  await page.getByText('Agent 工作流', { exact: true }).click();
  await expect(page.locator('details').first()).toHaveAttribute('open', '');
  await page.getByRole('button', { name: '全部', exact: true }).click();
  expect(errors).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('all five demo entrances support navigation and direct refresh', async ({ page }) => {
  for (const project of projects) {
    await page.goto('/');
    await page.getByRole('link', { name: `体验 Demo：${project.title}`, exact: true }).click();
    await expect(page).toHaveURL(`/demos/${project.flow}`);
    await expect(page.getByRole('heading', { name: project.title, exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Demo 开发中' })).toBeVisible();
    await page.reload();
    await expect(page.getByRole('heading', { name: 'Demo 开发中' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.getByRole('link', { name: '← 返回项目作品' }).click();
    await expect(page).toHaveURL('/#projects');
    await expect(page.getByRole('heading', { name: '项目作品' })).toBeVisible();
  }
});

test('unknown demo has a recoverable not-found page', async ({ page }) => {
  await page.goto('/demos/unknown');
  await expect(page.getByRole('heading', { name: '页面未找到' })).toBeVisible();
  await page.getByRole('link', { name: '返回项目', exact: true }).click();
  await expect(page.locator('#projects-grid .card')).toHaveCount(5);
});
