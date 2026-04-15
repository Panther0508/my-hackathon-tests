import { test, expect } from "@playwright/test";
import { runSteps } from "passmark";

test("Auth - API Key authentication", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Test API key authentication",
    steps: [
      { description: "Navigate to https://hoppscotch.io" },
      { description: "Click on the Authorization tab in the request panel" },
      { description: "Select API Key auth type" },
      { description: "Enter key name and value (e.g., Authorization and test-key-123)", data: { key: "Authorization", value: "test-key-123" } },
      { description: "Enter request URL and click Send", waitUntil: "response" },
    ],
    assertions: [
      { assertion: "Request sent with auth header" },
    ],
    test,
    expect,
  });
});