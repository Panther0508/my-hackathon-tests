import { test, expect } from "@playwright/test";
import { runSteps } from "passmark";

test("REST - Basic GET request", async ({ page }) => {
  test.setTimeout(180_000);
  await runSteps({
    page,
    userFlow: "Send GET request",
    steps: [
      { description: "Navigate to https://hoppscotch.io" },
      { description: "Enter https://echo.hoppscotch.io/status/200 in URL field and click Send", waitUntil: "200" },
    ],
    assertions: [
      { assertion: "Response shows 200" },
    ],
    test,
    expect,
  });
});