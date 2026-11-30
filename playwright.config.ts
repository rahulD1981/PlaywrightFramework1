import { defineConfig, devices } from '@playwright/test';
import { on } from 'cluster';

import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '.env') });
const baseURL = process.env.URL || process.env.URL_Dev || process.env.URL_QA || process.env.URL_PROD
;export default defineConfig({
   
  testDir: './tests',
  timeout: 30 * 1000,
  retries: 2,
  expect: {
    timeout: 5 * 1000,
  },
  fullyParallel: false,
  globalSetup: path.resolve(__dirname, 'helpers/global-setup.ts'),
  reporter: [['list'], 
            ['html', { open: 'never' }],
          ['allure-playwright', 
            {
              detail : true,
              suiteTitle : true,
              environmentInfo : {
                name: "TEST",
                appName : "CURA",
                Release : "Release 1",
                node_version : process.version
              },
            }]
        ],

  use: {
     baseURL: baseURL,
   
    trace: process.env.CI ? 'on' : 'on-first-retry',
    screenshot: 'on',
    video: 'retain-on-failure',
    headless: true,
  },
  projects: [
    {
      name: 'chrome',
      use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    },
    {
      name: 'edge',
      use: { ...devices['Desktop Chrome'], channel: 'msedge' },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
  ],
});
