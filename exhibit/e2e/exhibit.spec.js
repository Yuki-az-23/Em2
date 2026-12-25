// One visitor goes through the door as a participant, two people talk in the
// simulator, the chat ends, and the card it produced is found and embraced on
// the wall. Everything runs against the real local stack (npm run demo).
import { test, expect } from '@playwright/test';

const handleIn = async (pane) => {
  const text = await pane.innerText();
  return /קוראים לך (\S+)\./.exec(text)?.[1];
};

// WCAG contrast between a button's text and what is painted behind it.
const contrast = (locator) => locator.evaluate((el) => {
  const rgb = (c) => c.match(/[\d.]+/g).map(Number);
  const lum = ([r, g, b]) => [r, g, b]
    .map((v) => v / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
  let ground = el;
  while (ground.parentElement && rgb(getComputedStyle(ground).backgroundColor)[3] === 0) ground = ground.parentElement;
  const [hi, lo] = [lum(rgb(getComputedStyle(el).color)), lum(rgb(getComputedStyle(ground).backgroundColor))].sort((a, b) => b - a);
  return (hi + 0.05) / (lo + 0.05);
});

for (const colorScheme of ['light', 'dark']) {
  test(`both answers at the door are readable, ${colorScheme} theme`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto('/');
    for (const name of ['אני בוטח באות שלי', 'המגביר מעצב אותי']) {
      expect(await contrast(page.getByRole('button', { name }))).toBeGreaterThan(4.5);
    }
  });
}

for (const width of [1280, 360]) {
  test(`the whole wheel and all colors fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 860 });
    await page.goto('/wall');
    const wheel = page.getByRole('radiogroup');
    await expect(wheel.getByRole('radio')).toHaveCount(8);
    const clipped = await wheel.evaluate((svg) => {
      const box = svg.getBoundingClientRect();
      return [...svg.querySelectorAll('text, circle')].filter((n) => {
        const r = n.getBoundingClientRect();
        return r.left < box.left || r.right > box.right || r.top < box.top || r.bottom > box.bottom;
      }).length;
    });
    expect(clipped).toBe(0);
    const rows = await page.locator('.color-picker__option').evaluateAll((els) => new Set(els.map((e) => e.offsetTop)).size);
    expect(rows).toBe(2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test('door, simulator, wall', async ({ page }) => {
  // the door
  await page.goto('/');
  await page.getByLabel(/איך לקרוא לך/).fill('אלה כהן');
  await page.getByText('אני בוטח באות שלי').click();
  const sim = page.getByTestId('simulator-link');
  await expect(sim).toBeVisible();
  await sim.click();

  // the simulator: A has been greeted and asked to consent
  const a = page.getByTestId('pane-a');
  const b = page.getByTestId('pane-b');
  await expect(a).toContainText('מסכים');
  const handleA = await handleIn(a);
  expect(handleA).toBeTruthy();

  const sayIn = async (pane, testid, text) => {
    await page.getByTestId(`${testid}-input`).fill(text);
    await page.getByTestId(`${testid}-input`).press('Enter');
    await expect(pane).toContainText(text);
  };

  const tap = async (pane, testid, label) => {
    await pane.getByTestId(`${testid}-key`).filter({ hasText: label }).click();
    await expect(pane).toContainText(label);
  };

  await sayIn(a, 'pane-a', 'מסכים');
  await expect(a).toContainText('איזה רגש');
  await tap(a, 'pane-a', 'אמון');
  await expect(a).toContainText('ואיזה צבע?');
  await tap(a, 'pane-a', 'ליים');
  await expect(a).toContainText('נרשם: אמון, ליים');
  await expect(a.getByTestId('pane-a-key')).toHaveCount(0);
  await sayIn(a, 'pane-a', '/invite');
  await a.getByTestId('hand-over').click();
  await expect(b).toContainText('קוראים לך');
  const handleB = await handleIn(b);
  await sayIn(b, 'pane-b', 'מסכים');
  await tap(b, 'pane-b', 'עצב');
  await tap(b, 'pane-b', 'כחול');
  await expect(b).toContainText(`${handleA} נכנס`);
  await expect(a).toContainText(`${handleB} נכנס`);

  await sayIn(a, 'pane-a', 'זוכר את החוף בחיפה? הים היה שטוח.');
  await expect(b).toContainText(`${handleA}: זוכר את החוף בחיפה? הים היה שטוח.`);
  await sayIn(b, 'pane-b', 'זוכר. אמרת שמותר להתחיל מחדש.');
  await expect(a).toContainText(`${handleB}: זוכר. אמרת שמותר להתחיל מחדש.`);
  await sayIn(a, 'pane-a', '/end');
  await expect(b).toContainText('השיחה נסגרה');

  // the wall: enter at the card's state (trust/lime and sad/blue meet at feared/green), find it, embrace it
  await page.goto('/wall');
  await page.evaluate(() => localStorage.setItem('hermes.visitor', JSON.stringify({ emotion: 'feared', color: 'green' })));
  await page.reload();
  const card = page.getByTestId('wall-card').filter({ hasText: handleA }).filter({ hasText: handleB });
  await expect(card).toBeVisible({ timeout: 30_000 });
  await expect(card).not.toContainText('אלה');
  await expect(card).not.toContainText('חיפה');
  await expect(card).toContainText('0 חיבוקים');
  await card.getByRole('button', { name: 'לחבק' }).click();
  await expect(card).toContainText('1 חיבוקים');
});
