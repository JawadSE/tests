import { test, expect, Locator } from '@playwright/test';

test('XPATH Demo in Playwright', async ({ page }) => {
  await page.goto('https://www.w3schools.com/html/html_tables.asp')

//*1*self axis -select td element that conatins 'Germany'


const germanycell:Locator=page.locator("//td[text()='Germany']/self::td")
await expect(germanycell).toHaveText('Germany')

//*2*Parent axis <tr>
const parentRow:Locator=page.locator("//td[text()='Germany']/parent::tr")
await expect(parentRow).toContainText('Maria Anders')

//*3*child axis <td> <tr>
const secondRowcell:Locator=page.locator("//table[@id='customers']//tr[2]/child::td")
await expect(secondRowcell).toHaveCount(3)

//*4*Ancester axis 
const ancestorrow:Locator=page.locator("//td[text()='Germany']/ancestor::table")
await expect(ancestorrow).toHaveAttribute('id','customers')

//*5*Descendent axis //child and grandchild 
const allTds:Locator=page.locator("//table[@id='customers']/descendant::td")
await expect(allTds).toHaveCount(18)


//*6*Following axis -Get the <td> that comes after "germany" in doc order
const followingcell:Locator=page.locator("//td[normalize-space()='Germany']/following::td[1]")
await expect(followingcell).toHaveText("Centro comercial Moctezuma")

//*7*Following-sibling axis -Get the <td> to the right of "Germany"
const rightsibling:Locator=page.locator("//td[normalize-space()='Germany']/following-sibling::td")
await expect(rightsibling).toHaveCount(0)

//*8*Preceding element get td just before germany
const precdingcell:Locator=page.locator("//td[text()='Germany']/preceding::td[1]")
await expect(precdingcell).toHaveText("Maria Anders")

//*9*Preceding-sibling element get td tothe left of  germany
const leftprecedingsibling:Locator=page.locator("//td[text()='Germany']/preceding-sibling::td")
await expect(leftprecedingsibling).toHaveCount(2)
await expect(leftprecedingsibling.nth(0)).toHaveText("Alfreds Futterkiste")
await expect(leftprecedingsibling.nth(1)).toHaveText("Maria Anders")

})