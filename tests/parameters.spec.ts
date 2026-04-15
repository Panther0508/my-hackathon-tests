import { test, expect } from "@playwright/test";
import { runSteps } from "passmark";

test("Parameters - Query parameters", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Test query parameters",
    steps: [
      { description: "Navigate to https://hoppscotch.io" },
      { description: "Click on the Parameters tab" },
      { description: "Add parameter with key page and value 1", data: { key: "page", value: "1" } },
      { description: "Add another parameter with key limit and value 10", data: { key: "limit", value: "10" } },
      { description: "Enter URL https://jsonplaceholder.typicode.com/posts and click Send", waitUntil: "response" },
    ],
    assertions: [
      { assertion: "Response contains posts data" },
    ],
    test,
    expect,
  });
});