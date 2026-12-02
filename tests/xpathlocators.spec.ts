import {test,expect, Locator} from '@playwright/test';

test('XPATH Demo IN Playwright', async ({page})=>{

    await page.goto('https://demowebshop.tricentis.com/')
//1.Absolute xpath -logo

const Absolutelogo:Locator= page.locator('xpath=/html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]')
await expect(Absolutelogo).toBeVisible()

//2.Relative Path -logo
const Relativelogo:Locator= page.locator("//img[@alt='Tricentis Demo Web Shop']")
await expect(Relativelogo).toBeVisible()

//3. contains()
const products:Locator=page.locator("//h2/a[contains(@href, 'computer')]")
const productscount:number=await products.count()//method
console.log("no of products present:",productscount) //print
expect(productscount).toBeGreaterThan(0)
//console.log(await products.textContent())//name//error:strict mode violation
console.log('1st computer product=', await products.first().textContent())
console.log('last computer product=', await products.last().textContent())
console.log('1st computer product=', await products.nth(3).textContent())

//another method
 let productTitles:string[]=await products.allTextContents()
for(let pt of productTitles){
    console.log(pt)
}

//..4...starts-with method...//returns mul elements

const buildignProducts:Locator=page.locator("//h2/a[starts-with(@href,'/build')]")
const count:number=await buildignProducts.count()
expect(count).toBeGreaterThan(0)

//...5...text() . function.....//

const reglink: Locator=page.locator("//a[text()='Register']")
await expect(reglink).toBeVisible()

//..6...Last()....//
const lastitem: Locator=page.locator("//div[@class='column follow-us']//li[last()]")
await expect(lastitem).toBeVisible()
console.log('tesxt content of this ele',await lastitem.textContent())


//..7...position..//
const positionitem: Locator=page.locator("//div[@class='column follow-us']//li[position()=3]")
await expect(positionitem).toBeVisible()
console.log('tesxt content of this ele', await positionitem.textContent())



})
