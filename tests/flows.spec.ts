import { test, expect } from '@playwright/test';
import projects from '../src/data/projects.json' with { type: 'json' };

test('each project opens an embedded flow without navigation and restores focus', async ({ page, context }) => {
  await page.goto('/');
  for (const project of projects) {
    const card = page.locator('#projects-grid .card').filter({ has: page.getByRole('heading', { name: project.title, exact: true }) });
    await expect(card.locator('.project-actions > *')).toHaveText(['查看项目详情', '查看流程图', '体验 Demo']);
    const trigger = card.getByRole('button', { name: `查看流程图：${project.title}`, exact: true });
    await trigger.click();
    const modal = page.getByRole('dialog', { name: project.title, exact: true });
    await expect(modal).toBeVisible();
    const diagram = modal.frameLocator('iframe');
    await expect(modal.locator('iframe')).toHaveAttribute('src', `/flows/${project.flow}.html`);
    await expect(diagram.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(diagram.getByRole('heading', { level: 1 })).toContainText('业务');
    const businessText = await diagram.locator('svg').evaluateAll(elements => elements.map(element => element.textContent).join(' '));
    expect(businessText).not.toMatch(/FastAPI|LangGraph|Embedding|Neo4j|Cypher|FAISS|BM25|ReAct|Agent|MySQL|Redis|BERT|LoRA|SSE/);
    await expect(diagram.getByRole('button', { name: '导出图表', exact: true })).toBeVisible();
    expect(await diagram.locator('svg').evaluateAll(elements => elements.some(element => element.querySelectorAll('text').length > 10))).toBe(true);
    await expect(page).toHaveURL('/');
    expect(context.pages()).toHaveLength(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await diagram.getByRole('heading', { level: 1 }).click();
    await page.keyboard.press('Escape');
    await expect(modal).toHaveCount(0);
    await expect(trigger).toBeFocused();
    expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden');
  }
});

test('project details show responsibilities and results without embedded business flows', async ({ page, isMobile }) => {
  if (!isMobile) await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  for (const project of projects) {
  await page.getByRole('button', { name: `查看项目详情：${project.title}`, exact: true }).click();
  const details = page.locator('#detail');
  await expect(details.getByRole('heading', { name: '项目职责', exact: true })).toBeVisible();
  await expect(details.getByRole('heading', { name: '交付与评测', exact: true })).toBeVisible();
  const flowButton = details.getByRole('button', { name: `查看流程图：${project.title}`, exact: true });
  await expect(flowButton).toBeVisible();
  await expect(details.locator('img, iframe')).toHaveCount(0);
  if (!isMobile) {
    expect(await details.locator('#detail-body').evaluate(body => body.scrollHeight <= body.clientHeight + 1)).toBe(true);
  }
  expect(await details.evaluate(dialog => dialog.scrollWidth <= dialog.clientWidth)).toBe(true);
  await flowButton.click();
  const flow = page.locator('.flow-dialog');
  await expect(flow).toBeVisible();
  await expect(flow.locator('iframe')).toHaveAttribute('src', `/flows/${project.flow}.html`);
  await page.getByRole('button', { name: '关闭流程图', exact: true }).click();
  await expect(flow).toHaveCount(0);
  await expect(details).toBeVisible();
  await expect(flowButton).toBeFocused();
  expect(await page.evaluate(() => document.body.style.overflow)).toBe('hidden');
  await page.keyboard.press('Escape');
  await expect(details).toHaveCount(0);
  }
});
