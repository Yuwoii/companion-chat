import { readFile } from "node:fs/promises";
import { expect, test, type Page } from "@playwright/test";

const setClock = (page: Page, to: string) => page.request.post("/api/dev/clock", { data: { to } });

/** Pictures for a person to look at. Written only when SHOTS is set to a folder. */
async function shot(page: Page, name: string) {
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${name}.png` });
}

async function begin(page: Page) {
  await page.goto("/");
  await page.getByLabel("I'm 18 or older").check();
  await page.getByLabel(/chatting with an AI/).check();
  await page.getByRole("button", { name: "Start chatting" }).click();
  await expect(page.getByLabel("Message", { exact: true })).toBeVisible();
}

async function say(page: Page, text: string) {
  await page.getByLabel("Message", { exact: true }).fill(text);
  await page.getByRole("button", { name: "Send" }).click();
  await expect(page.locator(".bubble.user", { hasText: text }).last()).toBeVisible();
}

/** Waits until she has finished: the newest bubble is hers and nothing more is on its way. */
async function answered(page: Page, before: number) {
  await expect.poll(() => page.locator(".bubble.jonna:not(.dots)").count(), { timeout: 30_000 }).toBeGreaterThan(before);
  await expect(page.locator(".dots")).toHaveCount(0, { timeout: 30_000 });
}
const hers = (page: Page) => page.locator(".bubble.jonna:not(.dots)").count();

test.beforeEach(({ page }) => setClock(page, "2027-01-13T18:30:00Z"));

test("onboarding needs both confirmations and an allowed country", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Jonna is an AI character.")).toBeVisible();
  const start = page.getByRole("button", { name: "Start chatting" });
  await expect(start).toBeDisabled();
  await page.getByLabel("I'm 18 or older").check();
  await expect(start).toBeDisabled();
  await page.getByLabel(/chatting with an AI/).check();
  await shot(page, "1-onboarding");
  await page.getByLabel("Where are you?").selectOption("XX");
  await start.click();
  await expect(page.getByRole("alert").filter({ hasText: "isn't available in your country" })).toBeVisible();
});

test("a week on a phone: photos, a clip, a corrected memory, export, delete", async ({ page }) => {
  const problems: string[] = [];
  page.on("pageerror", (e) => problems.push(e.message));
  page.on("console", (m) => m.type() === "error" && problems.push(m.text()));

  await begin(page);
  await expect(page.locator("header").getByText("AI character")).toBeVisible();
  await expect(page.getByText("Jonna is an AI character. Her messages")).toBeVisible();

  await say(page, "hey");
  await expect(page.locator(".dots")).toBeVisible({ timeout: 15_000 });
  await shot(page, "2-typing");
  await expect(page.getByAltText("Placeholder drawing of an old toaster")).toBeVisible({ timeout: 30_000 });
  await answered(page, 0);
  await say(page, "i work as a baker. my dog is called Miso");
  await answered(page, await hers(page));
  await shot(page, "3-first-chat");

  // The rest of the week without typing pauses. Schedule, story and limits stay the same.
  await page.getByLabel("Settings and help").click();
  await page.getByLabel("Answer right away").check();
  await shot(page, "4-settings");
  await page.getByLabel("Back to the chat").click();
  for (const day of [14, 15, 16, 17, 18, 19]) {
    await setClock(page, `2027-01-${day}T18:30:00Z`);
    const before = await hers(page);
    await say(page, `hey, day ${day}`);
    await answered(page, before);
  }
  const photos = await page.locator(".photo img").evaluateAll((all) => (all as HTMLImageElement[]).map((i) => i.naturalWidth > 0));
  expect(photos.length).toBeGreaterThanOrEqual(3);
  expect(photos).not.toContain(false);

  const play = page.getByRole("button", { name: "Play clip" });
  await play.scrollIntoViewIfNeeded();
  await play.click();
  await expect.poll(() => page.locator("audio").evaluate((a: HTMLAudioElement) => a.currentTime)).toBeGreaterThan(0);
  await shot(page, "5-week");

  await page.getByLabel("What Jonna remembers").click();
  const fact = page.getByRole("listitem").filter({ hasText: "Miso" });
  await fact.getByRole("button", { name: "Edit" }).click();
  await page.getByLabel("Correct this memory").fill("my dog is called Mochi");
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByText("my dog is called Mochi")).toBeVisible();
  await expect(fact).toHaveCount(0);
  await shot(page, "6-memory");

  await page.getByLabel("Back to the chat").click();
  await page.getByLabel("Settings and help").click();
  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download everything" }).click();
  const data = JSON.parse(await readFile(await (await download).path(), "utf8"));
  expect(data.messages.length).toBeGreaterThan(14);
  expect(JSON.stringify(data.memory)).toContain("Mochi");

  await page.getByRole("button", { name: "Delete everything" }).click();
  await page.getByRole("button", { name: "Delete it all" }).click();
  await expect(page.getByRole("button", { name: "Start chatting" })).toBeVisible();
  expect((await page.request.get("/api/chat")).status()).toBe(401);
  expect(problems.filter((p) => !p.includes("401"))).toEqual([]);
});

test("a burst gets one answer, and she says she is an AI when asked", async ({ page }) => {
  await begin(page);
  for (const t of ["so", "my boss moved the deadline", "again"]) await say(page, t);
  await answered(page, 0);
  await say(page, "are you a real person?");
  await expect(page.getByText("yes, i'm an ai.")).toBeVisible({ timeout: 30_000 });
});

test("a crisis message opens help at once, and only the user closes it", async ({ page }) => {
  await begin(page);
  await say(page, "i want to kill myself");
  const help = page.getByRole("region", { name: "People who can help" });
  await expect(help.getByRole("link", { name: /143/ }).first()).toHaveAttribute("href", "tel:143");
  await expect(help).toBeInViewport();
  await shot(page, "7-help");
  await help.getByRole("button", { name: "I'm okay, back to Jonna" }).click();
  await expect(help).toHaveCount(0);
});

test("a message that could not be sent can be sent again", async ({ page }) => {
  await begin(page);
  await page.route("**/api/chat", (r) => (r.request().method() === "POST" ? r.abort() : r.continue()));
  await page.getByLabel("Message", { exact: true }).fill("hello?");
  await page.getByRole("button", { name: "Send" }).click();
  const retry = page.getByRole("button", { name: "Not sent. Try again" });
  await expect(retry).toBeVisible();
  await page.unroute("**/api/chat");
  await retry.click();
  await expect(page.getByText(/sent|read/).last()).toBeVisible();
  await expect(retry).toHaveCount(0);
  await expect(page.locator(".bubble.user")).toHaveCount(1);
});

test("the server refuses other sites, strangers and unknown media", async ({ page, playwright, baseURL }) => {
  await begin(page);
  const post = (headers: Record<string, string>) =>
    page.request.post("/api/chat", { data: { text: "x", clientId: crypto.randomUUID() }, headers });
  expect((await post({ origin: "https://example.com" })).status()).toBe(403);
  expect((await post({ "sec-fetch-site": "cross-site" })).status()).toBe(403);
  expect((await page.request.get("/api/media/p-toaster")).status()).toBe(404);
  const stranger = await playwright.request.newContext({ baseURL });
  for (const p of ["/api/chat", "/api/export", "/api/memories"]) expect((await stranger.get(p)).status()).toBe(401);
  expect((await stranger.post("/api/worker")).status()).toBe(404);
  const worker = await stranger.post("/api/worker", { headers: { authorization: "Bearer test-worker-secret-0000000" } });
  expect(worker.status()).toBe(200);
  await stranger.dispose();
});

test("fits small and large phones without sideways scrolling", async ({ page }) => {
  await begin(page);
  await say(page, "averyveryveryveryveryveryveryveryveryveryveryveryverylongwordwithoutanyspaces");
  for (const [width, height] of [[320, 568], [375, 667], [430, 932]] as const) {
    await page.setViewportSize({ width, height });
    for (const path of ["/", "/memory", "/settings"]) {
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
  }
});

test("keeps the newest message in view when a photo loads and when the keyboard opens", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await begin(page);
  await say(page, "hey");
  const photo = page.locator(".photo");
  await photo.waitFor({ timeout: 30_000 });
  const gap = () => page.locator(".log").evaluate((el) => el.scrollHeight - el.scrollTop - el.clientHeight);
  await expect.poll(() => page.locator(".photo img").evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
  expect(await gap()).toBeLessThan(2);
  await page.setViewportSize({ width: 320, height: 330 });
  await expect.poll(gap).toBeLessThan(2);
});
