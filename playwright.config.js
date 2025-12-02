// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'console';
import { channel } from 'diagnostics_channel';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
   workers:3,
  timeout:60*1000,
  expect : {
    timeout: 6*1000,
  },
  reporter : 'html',
  
  
  use: {
    browserName : 'chromium',
    // channel : 'chrome',  // forcefully set which chromium browser should be used
    headless : false,
  
    screenshot: 'off',
    trace : 'on'

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    
  },

 
});
module.exports = config
