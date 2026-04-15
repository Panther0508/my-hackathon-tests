import { test, expect } from "@playwright/test";
import { runSteps } from "passmark";

test("History - View request history", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "View request history",
    steps: [
      { description: "Navigate to https://hoppscotch.io" },
      { description: "Enter a test URL and click Send", waitUntil: "response" },
      { description: "Click on the History sidebar", waitUntil: "History" },
    ],
    assertions: [
      { assertion: "History shows recent requests" },
    ],
    test,
    expect,
  });
});