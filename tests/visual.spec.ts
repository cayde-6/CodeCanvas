import { expect, test } from '@playwright/test';

const disableAnimations = `
* {
  animation: none !important;
  transition: none !important;
}
.cm-cursor, .cm-cursorLayer {
  animation: none !important;
}
`;

test.describe('visual', () => {
  test('homepage layout', async ({ page }) => {
    await page.goto('/');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addStyleTag({ content: disableAnimations });
    await page.waitForLoadState('networkidle');
    await page.waitForFunction(() => document.fonts?.status === 'loaded');

    await expect(page).toHaveScreenshot('page.png', { fullPage: true });
    await expect(page.locator('.code-shell')).toHaveScreenshot('editor.png');
  });
});
