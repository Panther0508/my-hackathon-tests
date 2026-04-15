import { test, expect } from "@playwright/test";
import { runSteps } from "passmark";

test("GraphQL - Execute query", async ({ page }) => {
  test.setTimeout(180_000);
  await runSteps({
    page,
    userFlow: "Execute GraphQL query",
    steps: [
      { description: "Navigate to https://hoppscotch.io" },
      { description: "Switch to GraphQL, enter endpoint and query { countries { name code } }, then click Send", waitUntil: "data" },
    ],
    assertions: [
      { assertion: "Response contains countries" },
    ],
    test,
    expect,
  });
});