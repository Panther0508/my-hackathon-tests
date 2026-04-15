import { test, expect } from "@playwright/test";
import { runSteps } from "passmark";

test("Environment - Use variable", async ({ page }) => {
  test.setTimeout(180_000);
  await runSteps({
    page,
    userFlow: "Use environment variable",
    steps: [
      { description: "Navigate to https://hoppscotch.io" },
      { description: "Open environment, create variable baseURL, then use {{baseURL}}/status/200 and click Send", waitUntil: "200" },
    ],
    assertions: [
      { assertion: "Response shows 200" },
    ],
    test,
    expect,
  });
});