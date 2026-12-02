// /* 

// page.getByRole() to locate by explicit and implicit accessibility attributes.
// page.getByText() to locate by text content.
// page.getByLabel() to locate a form control by associated label's text.
// page.getByPlaceholder() to locate an input by placeholder.
// page.getByAltText() to locate an element, usually image, by its text alternative.
// page.getByTitle() to locate an element by its title attribute.
// page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).
// */

import {test,expect, Locator} from '@playwright/test';

 test('Verify Playwright locators',async({page})=>{

    await page.goto('https://automationexercise.com/')

// //1. page.getByAltText() to locate an element, usually image, by its text alternative.
// //use this locator when our element support alt text such as img and area elemets

  const logo:Locator=page.getByAltText('Website for automation practice')
 await expect(logo).toBeVisible();



////2. page.getByText() to locate by text content.
// //for visble text not an attribute <welcome>

 //const text:Locator=page.getByText('Full-Fledged practice website for Automation Engineers')
// await expect(text).toBeVisible

//or

 await expect(page.getByText('Full-Fledged practice website for Automation Engineers').first()).toBeVisible();
 
//.....3. page.getByRole() to locate by explicit and implicit accessibility attributes.
//include ..bittons...checkbox....headings...
//implicit define role...tag and role same like button
//explicit define role ..tag and role diff...headings

await page.getByRole('link',{name:'Signup'}).click()
await expect(page.getByRole('heading',{name:'Signup'})).toBeVisible()//also used getbytext

//4. page.getByLabel() to locate a form control by associated label's text.
//form...radiobuttons,sign upform,mulforms etc

// test('Verify Playwright locators',async({page})=>{

//      await page.goto('https://www.opencart.com/')
// await page.getByRole('link',{name:'Register'}).click()
// await expect(page.getByRole('heading',{name:'Register'})).toBeVisible()
// await page.getByLabel('Username:').fill('jawadkhan')
// await page.getByLabel('First Name:').fill('Jawad')
// await page.getByLabel('Last Name:').fill('Ahmed')
// await page.getByLabel('Email Address:').fill('jawad@16.com')
// await page.getByLabel('Country:').fill('PAK')
// await page.getByLabel('Password:').fill('jawad@16')
  

//await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');

  // These inputs are properly linked with <label> tags on this page
 // await page.getByLabel('Email Address:').fill('jawad@16.com');
  //await page.getByLabel('Password:').fill('Secret123');
  //await page.getByLabel('Your Age:').fill('24');


//5...page.getByPlaceholder() to locate an input by placeholder.
//attribute

 await page.getByPlaceholder('Name').fill('jawad')
 await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').fill('jawad@16.com');
await page.getByRole('button', { name: 'Signup' }).click();

// 6..page.getByTitle() to locate an element by its title attribute.
//when touse:when our element has a meaningful title attribute

await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');
await expect(page.getByTitle('Home page link')).toBeVisible();
await expect(page.getByTitle('HyperText Markup Language')).toBeVisible();



// 7. getByTestId() - Matches data-testid="..." attributes
//rarely used..it is customizable..when locatororrole are not stable
await expect(page.getByTestId('profile-email')).toHaveText('john.doe@example.com');
await page.getByTestId('edit-profile-btn').click();

})



