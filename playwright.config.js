// @ts-check
import { defineConfig, devices, expect } from '@playwright/test';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config=({
  testDir: './tests',

  timeout: 40*1000,
  expect:{
    timeout: 5000,
  },
  reporter:'html',
  
  use: {
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
  browserName:'firefox',
   // Local: Headed | GitHub Actions: Headless
    headless: !!process.env.CI,
  screensho:'on',
  trace:'retain-on-failure',
  viewreport:null,
  launchOptions:{
    args:["--start-maximized"]
  },

  },

});

module.exports=config
