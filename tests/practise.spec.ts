import {test,expect,Locator} from "@playwright/test"

test("verifycheckbox", async ({page})=>{

   await page.goto("https://the-internet.herokuapp.com/checkboxes");

//await page.getByRole("checkbox", {name:'checkbox'}).check();
//await expect(page.getByRole("checkbox", { name: "checkbox" })).toBeChecked();

const firstCheckbox = page.locator("input[type='checkbox']").first();
  await firstCheckbox.check();

  await expect(firstCheckbox).toBeChecked();



});
