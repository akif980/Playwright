import {test , expect } from '@playwright/test'
test ('Demo ', async({page}) => {
  await page.goto('https://demo.applitools.com/')
  await page.pause()
})
