import {test,expect} from '@playwright/test';



// test('title',()=>{
//    //step1
//    // step2
//    // step3                        //syntax ..step1...n
// })

 test('Verify page title',async({page})=>{

await page.goto('https://www.icc-cricket.com/')

var title:String=await page.title()
console.log('Tile:',title)

await expect(page).toHaveTitle('Home | ICC') //assertion
 
 })