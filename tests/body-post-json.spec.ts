import { test, expect } from "@playwright/test";
import { runSteps } from "passmark";

test("Body - POST JSON", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Test POST request with JSON body",
    steps: [
      { description: "Navigate to https://hoppscotch.io" },
      { description: "Change method from GET to POST" },
      { description: "Click on the Body tab and select JSON" },
      { description: "Enter JSON body with title and body fields", data: { body: '{"title": "test", "body": "hello", "userId": 1}' } },
      { description: "Enter URL https://jsonplaceholder.typicode.com/posts and click Send", waitUntil: "201" },
    ],
    assertions: [
      { assertion: "Response shows created post with id" },
    ],
    test,
    expect,
  });
});