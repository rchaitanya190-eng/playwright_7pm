import {test,expect,Locator} from "@playwright/test"

test("register", async ({page})=>{

await page.goto("https://demowebshop.tricentis.com/");

await page.getByRole("link", {name:"Register"}).click();

await page.getByRole("radio", {name: "Male", exact:true}).click();

//await page.getByRole("textbox", {name: 'FirstName'}).fill("Chaitanya");
await page.getByRole('textbox', {name: 'First name'}).fill("Chaitanya");
await page.getByRole('textbox', {name: 'Last name'}).fill("Ranva");
await page.getByRole('textbox', {name: 'Email'}).fill("Ranva.chaitanya@gmail.com");

  // Fill in the password field by role and accessible name
await page.getByRole('textbox', { name: 'Password:', exact: true }).fill('MySecurePass123!');
  
  // Fill in the confirm password field
await page.getByRole('textbox', { name: 'Confirm password:', exact: true }).fill('MySecurePass123!');

await page.getByRole('button', {name:'Register'}).click();

await page.waitForTimeout(5000);


});

