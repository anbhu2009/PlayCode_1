const {test,expect} =require('@playwright/test')
test('Home Page',async({page})=>{
    await page.goto('https://www.google.com');
    const paget=await page.title();
    
    console.log(paget);
})
