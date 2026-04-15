import { test, expect } from "@playwright/test";
import { runSteps } from "passmark";

test("REST - Custom Headers", async ({ page }) => {
  test.setTimeout(180_000);
  await runSteps({
    page,
    userFlow: "Send with headers",
    steps: [
      { description: "Navigate to https://hoppscotch.io" },
      { description: "Add header X-Custom-Header with value BreakingAppsHackathon and enter URL https://echo.hoppscotch.io/headers, then click Send", waitUntil: "response" },
    ],
    assertions: [
      { assertion: "Response contains X-Custom-Header" },
    ],
    test,
    expect,
  });
});