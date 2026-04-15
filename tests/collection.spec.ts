import { test, expect } from "@playwright/test";
import { runSteps } from "passmark";

test("Collection - Save request", async ({ page }) => {
  test.setTimeout(180_000);
  await runSteps({
    page,
    userFlow: "Save to collection",
    steps: [
      { description: "Navigate to https://hoppscotch.io" },
      { description: "Enter URL, save as Hackathon Demo Request to Hackathon Collection", waitUntil: "Collection" },
    ],
    assertions: [
      { assertion: "Request saved" },
    ],
    test,
    expect,
  });
});