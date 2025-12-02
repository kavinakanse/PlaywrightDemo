// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'console';
import { channel } from 'diagnostics_channel';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
    testDir: './tests',
    retries : 1,
    timeout: 60 * 1000,
    expect: {
        timeout: 6 * 1000,
    },
    reporter: 'html',

    projects: [
        {
            name: 'Chrome',
            use: {
                browserName: 'chromium',
                // channel : 'chrome',  // forcefully set which chromium browser should be used
                headless: false,
                screenshot: 'off',
                trace: 'on'

                /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */

            }
        },
        {
            name: 'Firefox',
            use: {
                browserName: 'firefox',
                // channel : 'chrome',  // forcefully set which chromium browser should be used
                // headless: true,
                screenshot: 'off',
                // video: 'retain-on-failure',
                trace: 'on',
                // ignoreHttpsError: true,
                Permissions: ['geolocation'],
                // viewport:{width: 720, height: 720}
                // ...devices['iPhone 11']

                /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */

            }
        }

    ]



});
module.exports = config
