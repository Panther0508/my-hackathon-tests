import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import { configure } from 'passmark';

dotenv.config({ path: path.resolve(__dirname, '.env') });

configure({
  ai: {
    models: {
      stepExecution: "openrouter/gpt-4o",
      userFlowLow: "openrouter/gpt-4o",
      userFlowHigh: "openrouter/gpt-4o",
      assertionPrimary: "openrouter/gpt-4o",
      assertionSecondary: "openrouter/gpt-4o",
      assertionArbiter: "openrouter/gpt-4o",
      utility: "openrouter/gpt-4o",
    },
  },
});

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  use: { trace: 'on-first-retry' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  ],
});