import {test,expect} from '@playwright/test';



// test('title',()=>{
//    //step1
//    // step2
//    // step3                        //syntax ..step1...n
// })

 test('Verify page URL',async({page})=>{

await page.goto('https://www.icc-cricket.com/')

var url:String=await page.url()
console.log('Url:',url)

await expect(page).toHaveURL('https://www.icc-cricket.com/') //assertion
 
 })