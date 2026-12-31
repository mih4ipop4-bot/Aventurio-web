import { expect, test } from '@playwright/test'

test('runs the isolated Argon2id profile matrix in a Web Worker', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /Argon2id benchmark/i })).toBeVisible()
  await page.getByRole('button', { name: /Run benchmark/i }).click()
  await expect(page.locator('#status')).toContainText('Finished', { timeout: 120_000 })
  await expect(page.locator('#results tr')).toHaveCount(5)

  const reportText = await page.locator('#report').textContent()
  const report = JSON.parse(reportText ?? '{}') as {
    results?: Array<{ medianMs?: number; p95Ms?: number; error?: string }>
  }
  expect(report.results).toHaveLength(5)
  for (const result of report.results ?? []) {
    expect(result.error).toBeUndefined()
    expect(result.medianMs).toEqual(expect.any(Number))
    expect(result.p95Ms).toEqual(expect.any(Number))
  }
})
