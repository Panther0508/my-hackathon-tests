import { test, expect } from "@playwright/test";
import { runSteps } from "passmark";

test("Realtime - WebSocket connection", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Test WebSocket realtime connection",
    steps: [
      { description: "Navigate to https://hoppscotch.io" },
      { description: "Click on the Realtime tab/menu option" },
      { description: "Select WebSocket option", waitUntil: "connect" },
      { description: "Enter WebSocket URL wss://echo.websocket.org and connect", waitUntil: "connected" },
    ],
    assertions: [
      { assertion: "WebSocket connected successfully" },
    ],
    test,
    expect,
  });
});