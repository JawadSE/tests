

/*
css (cascading style sheets)
html+js+css=produce web pages
Types
1)Absolute css 
2)Relative css

Tag with id
Tag with class
Tag with any other attribute
Tag with class and attribute
# rep id
. rep class
page.locator(css/xpath)
*/
import { test,expect,Locator } from "@playwright/test";

test("verify css Locators",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
// (A) //1.tag#id
// const searchbox:Locator= page.locator("input#small-searchterms")
// await searchbox.fill("T-Shirts");
// await expect(page.locator("input#small-searchterms")).toBeVisible();

//2.tag  .class
// await page.locator("input.search-box-text").fill("T-Shirts")


// //3.tag[attribute=value]
// await page.locator("input[name=q]").fill("T-Shirts")

// //4.tag.class[attribute=value]
// await page.locator("input.search-box-text[value='Search store']").fill("T-Shirts")


//(B) Absolute css locators /will start from the root

// html > body > div > div >div>main>div>div>p[id=para2]
// not used not prefarable


//(C) Relative

//p#para1
//p[id=para1]
//p.sub
//p.sub:nth-child(2) only top tobottom approach in this locators method
//p[id^=pa] ^start with
//p[id$=e] $ end with
//p[id*='is'] * conatin si
//p[id='para1']:not([class$='section-index'])
//p[id='para1']+*
await page.waitForTimeout(3000) //mast cheez 



})


