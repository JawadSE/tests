import{test,expect} from "@playwright/test";

test('ICC',async({page})=>{

await page.goto("https://www.icc-cricket.com/")
var title:string=await page.title()
console.log("What is the title of this page: ",title)
await expect(page).toHaveTitle("Home | ICC")


})
