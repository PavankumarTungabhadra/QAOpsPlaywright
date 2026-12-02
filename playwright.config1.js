// @ts-check
import { defineConfig, devices, expect } from '@playwright/test';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config=({
  testDir: './tests',
  retries:1,

  timeout: 40*1000,
  expect:{
    timeout: 5000,
  },
  reporter:'html',
  
  projects:
  [
    {
    name:'firefox',
      use: {
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
  browserName:'firefox',
  headless: false,
  screensho:'on',
  trace:'retain-on-failure',
  viewreport:null,
  launchOptions:{args:["--start-maximized"]},
  }
},
 {
    name:'safari',
      use: {
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
  browserName:'webkit',
  headless: false,
  screensho:'on',
  trace:'retain-on-failure',
  // ...devices['iPhone 11 Pro Max landscape']

  // viewreport:null,
  // launchOptions:{args:["--start-maximized"]},
  }
},
  {
   name:'chrome',

      use: {
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
  browserName:'chromium',
  headless: false,
   video: 'retain-on-failure',
  screensho:'on',
  trace:'retain-on-failure',
  // ...devices['iPhone 11 Pro Max'],
 
  }
  }
  ]


});

module.exports=config
