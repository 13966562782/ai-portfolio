import { test, expect } from '@playwright/test';
import projects from '../src/data/projects.json' with { type: 'json' };

test('work experience shows summaries and independently expandable details', async ({ page }) => {
  await page.goto('/');
  const entries = page.locator('#experience article');
  await expect(entries).toHaveCount(2);
  for (const entry of await entries.all()) {
    await expect(entry.locator('.experience-summary')).toBeVisible();
    await expect(entry.locator('.experience-highlights')).toBeHidden();
  }
  const first = entries.first();
  await first.locator('summary').click();
  await expect(first.locator('.experience-highlights')).toBeVisible();
  await expect(first.locator('summary')).toContainText('收起详情');
  await expect(entries.last().locator('.experience-highlights')).toBeHidden();
  await first.locator('summary').press('Enter');
  await expect(first.locator('.experience-highlights')).toBeHidden();
  await expect(first.locator('summary')).toContainText('查看详情');
});

test('preserves personal introduction, project filtering, modal and collapsible skills', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { name: '王宇畅', exact: true })).toBeVisible();
  await expect(page.locator('.personal-focus')).toContainText('让模型理解需求');
  await expect(page.locator('.personal-facts')).toHaveCount(0);
  await expect(page.locator('.strengths-summary li')).toHaveCount(3);
  await expect(page.locator('.strengths-summary')).toContainText('能开发');
  await expect(page.locator('.strengths-summary')).toContainText('懂业务');
  await expect(page.locator('.strengths-summary')).toContainText('能落地');
  await expect(page.locator('.strengths-summary')).toContainText('重交付');
  await expect(page.locator('.strengths-summary')).toContainText('能优化');
  await expect(page.locator('.strengths-summary')).toContainText('控风险');
  await expect(page.locator('.workflow-demo, .pipeline')).toHaveCount(0);
  await expect(page.locator('#projects-grid .card')).toHaveCount(5);
  const projectCards = page.locator('#projects-grid .card');
  const bounds = await projectCards.evaluateAll(cards => cards.map(card => {
    const { x, y, width, height } = card.getBoundingClientRect();
    return { x, y, width, height };
  }));
  for (let index = 1; index < bounds.length; index++) {
    expect(bounds[index].x).toBeCloseTo(bounds[0].x, 0);
    expect(bounds[index].width).toBeCloseTo(bounds[0].width, 0);
    expect(bounds[index].y).toBeGreaterThanOrEqual(bounds[index - 1].y + bounds[index - 1].height);
  }
  await expect(projectCards.first()).toContainText(projects[0].organization);
  await expect(projectCards.first()).toContainText(projects[0].date);
  await page.getByRole('button', { name: '医疗', exact: true }).click();
  await expect(page.locator('#projects-grid .card')).toHaveCount(2);
  const detailButton = page.getByRole('button', { name: `查看项目详情：${projects[0].title}`, exact: true });
  await detailButton.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('dialog').getByRole('heading', { name: projects[0].title })).toBeVisible();
  await expect(page.getByRole('dialog').getByRole('heading', { name: '业务流程' })).toHaveCount(0);
  await expect(page.getByRole('dialog').locator('img, iframe')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(detailButton).toBeFocused();
  await expect(page.locator('#skills .skill-card')).toHaveCount(9);
  await expect(page.locator('#skills .skill-card[open]')).toHaveCount(0);
  const firstSkill = page.locator('#skills .skill-card').first();
  await expect(firstSkill.locator('.skill-content')).toBeHidden();
  await firstSkill.locator('summary').click();
  await expect(firstSkill.locator('.skill-content')).toBeVisible();
  await expect(firstSkill).toContainText('并行检索');
  await firstSkill.locator('summary').press('Enter');
  await expect(firstSkill.locator('.skill-content')).toBeHidden();
  for (const skill of await page.locator('#skills .skill-card').all()) {
    await skill.locator('summary').click();
    await expect(skill.locator('.skill-content')).toBeVisible();
  }
  await expect(page.locator('#skills')).toContainText('DeepSeek Harness');
  expect(await page.locator('.hero').evaluate(hero => hero.nextElementSibling?.id)).toBe('skills');
  expect(await page.locator('#skills').evaluate(skills => skills.nextElementSibling?.id)).toBe('projects');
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
