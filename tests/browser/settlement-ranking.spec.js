import { test, expect } from '@playwright/test';

test('真实对局结算支持昵称筛选、空态、清空与重开', async ({ page }, testInfo) => {
  await page.addInitScript(() => {
    const values = [211 / 400, 0];
    Math.random = () => values.shift() ?? 0;
  });

  await page.goto('/legacy-snake/');
  await page.getByLabel('玩家 1 昵称').fill('ALISON');
  await page.getByLabel('玩家 2 昵称').fill('Alice');
  await page.getByRole('button', { name: '开始游戏' }).click();

  const player1Score = page.locator('#player1Score');
  await expect(player1Score).toHaveText('10', { timeout: 2_000 });
  await page.keyboard.press('ArrowUp');
  await page.waitForTimeout(150);
  await page.keyboard.press('ArrowLeft');
  await page.screenshot({
    path: testInfo.outputPath('direction-input-after-real-score.png'),
    fullPage: true,
  });

  const modal = page.getByRole('dialog', { name: '游戏结束' });
  await expect(modal).toBeVisible({ timeout: 5_000 });

  const rows = page.locator('#settlementRanking .ranking-row');
  await expect(rows).toHaveCount(2);
  await expect(rows.nth(0)).toContainText('第 1 名');
  await expect(rows.nth(0)).toContainText('ALISON');
  await expect(rows.nth(0)).toContainText('10 分');
  await expect(rows.nth(1)).toContainText('第 2 名');
  await expect(rows.nth(1)).toContainText('Alice');
  await expect(rows.nth(1)).toContainText('0 分');

  const query = page.getByLabel('按昵称查找');
  await query.fill('ali');
  await expect(rows).toHaveCount(2);

  await query.fill('lice');
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toContainText('第 2 名');
  await expect(rows.first()).toContainText('Alice');
  await expect(rows.first()).toContainText('0 分');

  await query.fill('100');
  await expect(rows).toHaveCount(0);
  await expect(page.getByRole('status')).toHaveText('未找到匹配玩家');

  await query.fill('missing');
  await expect(rows).toHaveCount(0);
  await expect(page.getByRole('status')).toHaveText('未找到匹配玩家');

  await query.fill('');
  await expect(rows).toHaveCount(2);
  await expect(rows.nth(0)).toContainText('第 1 名ALISON10 分');
  await expect(rows.nth(1)).toContainText('第 2 名Alice0 分');

  await page.screenshot({
    path: testInfo.outputPath('settlement-ranking-after-filter-reset.png'),
    fullPage: true,
  });
  await testInfo.attach('验收结果', {
    body: JSON.stringify({
      workflowId: 'c1c758ea-35b8-474f-843b-d4c6f72cd052',
      player1: { nickname: 'ALISON', score: 10, originalRank: 1 },
      player2: { nickname: 'Alice', score: 0, originalRank: 2 },
      actions: ['keyboard:ArrowUp', 'keyboard:ArrowLeft'],
      path: '真实昵称输入 -> 真实吃食计分 -> 真实键盘方向输入 -> 真实碰撞结束 -> 结算筛选 -> 清空 -> 重开',
    }, null, 2),
    contentType: 'application/json',
  });

  await page.getByRole('button', { name: '再玩一次' }).click();
  await expect(modal).toBeHidden();
  await expect(query).toHaveValue('');
  await expect(rows).toHaveCount(0);
  await expect(page.locator('#menuScreen')).toBeHidden();
});
