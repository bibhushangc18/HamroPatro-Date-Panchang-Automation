import { test, expect } from '@playwright/test';
import { Homepage } from '../data/homepage';


function normalizeDate(dateText) {
  const [datePart, dayPart] = dateText.split(',');
  const parts = datePart.trim().split(' ');

  if (parts[0].length === 4) {
    return `${parts[2]} ${parts[1]} ${parts[0]}, ${dayPart.trim()}`;
  }

  return `${parts[0]} ${parts[1]} ${parts[2]}, ${dayPart.trim()}`;
}

test('Validate today calendar details', async ({ page }) => {
  await page.goto('https://hamropatrowebsite.hamropatro.com/');

  const homePage = new Homepage(page);

  // Step 1: Capture home page values
  const expectedDate = await homePage.getDateText();
  const expectedPanchang = await homePage.getPanchang();

  console.log('Home Date:', expectedDate);
  console.log('Home Panchang:', expectedPanchang);

  // Step 2 & 3: Open today's details page
  await homePage.openCalendardatetoday();

  // Step 4: Capture details page values
  const actualDate = await homePage.getCalendarDate();

  const nakshatra = await homePage.getNakshatra();
  const yoga = await homePage.getYoga();
  const chandra = await homePage.getChandra();

  const actualPanchang =
    `${nakshatra} · ${yoga} · ${chandra}`;

  console.log('Details Date:', actualDate);
  console.log('Details Panchang:', actualPanchang);

  console.log('Normalized Expected:', normalizeDate(expectedDate));
console.log('Normalized Actual:', normalizeDate(actualDate));

  // Step 5: Assertions
  expect(
  normalizeDate(actualDate)
).toBe(
  normalizeDate(expectedDate)
);

try {
  expect(
    actualPanchang.replace(/\s+/g, ' ').trim()
  ).toBe(
    expectedPanchang.replace(/\s+/g, ' ').trim()
  );
} catch (error) {
  console.log('BUG FOUND: Panchang mismatch');
  console.log('Expected:', expectedPanchang);
  console.log('Actual:', actualPanchang);
  throw error; // Important: still fail the test
}
});