import{test,expect,Locator} from "@playwright/test"

test("verify CSS locator", async ({page}) => {

await page.goto("https://demowebshop.tricentis.com/");

//tag#id

//const searchbox:Locator = page.locator("input#small-searchterms");
//await searchbox.fill("T-Shirts");

//tag.class
//await page.locator("input.search-box-button").click();
//await page.locator(".search-box-button").click();

//tag[attribute=value]
//await page.locator("input[id=small-searchterms]").fill("T-Shirts"); //taking attribute - id | input - tag | value - small-searchterms
await page.locator("[id=small-searchterms]").fill("T-Shirts");

//tag.class[attribute=value]
//await page.locator("input.search-box-button[value='Search']").click();
await page.locator(".search-box-button[value='Search']").click();

await page.waitForTimeout(5000);

});

