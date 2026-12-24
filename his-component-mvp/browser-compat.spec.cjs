const { test, expect } = require('@playwright/test');

test('Collapse supports mouse, keyboard, controlled state and disabled panels', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/browser-compat.html');
  await expect(page.getByRole('heading', { name: 'HIS compatibility test' })).toBeVisible();
  const trigger = page.getByRole('button', { name: '就诊摘要' });
  const disabled = page.getByRole('button', { name: '禁用面板' });
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(disabled).toBeDisabled();
  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByTestId('selection')).toHaveText('summary');
  await expect(page.getByText('患者详情')).toBeVisible();
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByTestId('selection')).toHaveText('');
  expect(errors).toEqual([]);
});
