import {test,expect,locator} from '@playwright/test'

test("search books", async ({page})=>{

//await page.getByPlaceholder("Search store").fill("Books");
//await page.getByRole("button", {name:"Search"}).click();

//--------------
await page.goto("https://demo.nopcommerce.com/");

await page.getByRole("link", {name:"Register"}).click();
await expect (page.getByText("Register")).toBeVisible();
await page.getByRole("radio", {name: "Male"}).click();
await page.getByLabel("First name",).fill("Raju");


})