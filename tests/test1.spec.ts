import { test, expect } from '@playwright/test';
import { clear } from 'node:console';

// page --> Fixture(page)
test("TS01_verify application title", async ({ page }) => {

    await page.goto("https://www.amazon.in");

    // Use await for page.title() as it returns a Promise
    let title: string = await page.title();
    console.log(title);

    // Note: Verify the regex/string matches the actual title precisely
    await expect(page).toHaveTitle(/Online Shopping site/);
    
});
