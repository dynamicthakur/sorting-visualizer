const { test, expect } = require('@playwright/test');

test('renders the array bars on load', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Sorting Visualizer');
  await expect(page.locator('#array_container > *')).not.toHaveCount(0);
});

test('generate button rebuilds the array', async ({ page }) => {
  await page.goto('/');
  const bars = page.locator('#array_container > *');
  const before = await bars.evaluateAll((els) => els.map((el) => el.style.height));

  await page.locator('#a_generate').click();

  const after = await bars.evaluateAll((els) => els.map((el) => el.style.height));
  expect(after.length).toBeGreaterThan(0);
  expect(after).not.toEqual(before);
});

test('bubble sort leaves the bars in ascending order', async ({ page }) => {
  await page.goto('/');

  // Smallest array + fastest speed keeps the run short.
  await page.locator('#a_size').fill('20');
  await page.locator('#a_speed').fill('5');
  await page.locator('#a_generate').click();

  await page.getByRole('button', { name: 'Bubble' }).click();

  await expect(async () => {
    const heights = await page
      .locator('#array_container > *')
      .evaluateAll((els) => els.map((el) => parseFloat(el.style.height)));
    expect(heights).toEqual([...heights].sort((a, b) => a - b));
  }).toPass({ timeout: 60_000 });
});
