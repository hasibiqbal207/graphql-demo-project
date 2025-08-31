import { test, expect } from '@playwright/test';

test.describe('Property Search', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
  });

  test('basic search flow', async ({ page }) => {
    // Search for a property
    await page.fill('[placeholder="Search properties..."]', 'apartment');
    await page.waitForTimeout(300); // Wait for debounce

    // Apply filters
    await page.selectOption('select[aria-label="Sale Type"]', 'rent');
    await page.click('text=apartment'); // Select apartment type
    await page.fill('input[aria-label="City"]', 'Berlin');
    
    // Verify filters are applied
    const url = new URL(page.url());
    expect(url.searchParams.get('search')).toBe('apartment');
    expect(url.searchParams.get('saleType')).toBe('rent');
    expect(url.searchParams.get('city')).toBe('Berlin');

    // Check if results are displayed
    await expect(page.locator('.MuiCard-root')).toHaveCount(12);
  });

  test('pagination and sorting', async ({ page }) => {
    // Go to page 2
    await page.click('button[aria-label="Go to page 2"]');
    
    // Change items per page
    await page.selectOption('select[aria-label="Items per page"]', '24');
    
    // Sort by price ascending
    await page.selectOption('select[aria-label="Sort by"]', 'price-asc');
    
    // Verify URL parameters
    const url = new URL(page.url());
    expect(url.searchParams.get('page')).toBe('2');
    expect(url.searchParams.get('perPage')).toBe('24');
    expect(url.searchParams.get('sortBy')).toBe('price');
    expect(url.searchParams.get('sortOrder')).toBe('asc');
  });

  test('save and apply search', async ({ page }) => {
    // Set up a search
    await page.fill('[placeholder="Search properties..."]', 'luxury');
    await page.selectOption('select[aria-label="Sale Type"]', 'buy');
    await page.fill('input[aria-label="City"]', 'Munich');
    
    // Save the search
    await page.click('button:text("Save Search")');
    await page.fill('input[aria-label="Search Name"]', 'Luxury Munich Properties');
    await page.click('button:text("Save")');
    
    // Clear filters
    await page.click('button:text("Reset Filters")');
    
    // Apply saved search
    await page.click('button:text("Saved Searches")');
    await page.click('text=Luxury Munich Properties');
    
    // Verify filters are restored
    expect(await page.inputValue('[placeholder="Search properties..."]')).toBe('luxury');
    expect(await page.inputValue('input[aria-label="City"]')).toBe('Munich');
  });
});
