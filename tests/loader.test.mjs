import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { after, before, test } from "node:test";
import { chromium } from "playwright-core";
import { preview } from "vite";

let server, browser, url;
const ready = "#root > :not([inert]) main";

before(async () => {
  server = await preview({ preview: { host: "127.0.0.1", open: false } });
  url = server.resolvedUrls.local[0];
  browser = await chromium.launch({ channel: "chrome", args: ["--mute-audio"] });
});

after(async () => {
  await browser?.close();
  await server?.close();
});

async function openPage(t) {
  const page = await browser.newPage({ viewport: { width: 375, height: 667 }, reducedMotion: "reduce" });
  t.after(() => page.close());
  page.setDefaultTimeout(10000);
  return page;
}

test("all production resources have finished when the loader reaches 100%", async t => {
  const page = await openPage(t);
  await page.addInitScript(() => {
    const observer = new MutationObserver(() => {
      if (!document.querySelector('[data-phase="leaving"]')) return;
      observer.disconnect();
      window.atCompletion = {
        paths: performance.getEntriesByType("resource").map(entry => new URL(entry.name).pathname),
        fonts: [...document.fonts].map(face => face.status),
        images: [...document.images].every(image => image.complete && image.naturalWidth > 0),
        audio: document.querySelector("audio").readyState,
      };
    });
    observer.observe(document, { subtree: true, attributes: true, childList: true });
  });
  await page.goto(url);
  await page.waitForSelector(ready);
  const state = await page.evaluate(() => window.atCompletion);
  const resources = readdirSync("dist", { recursive: true })
    .filter(file => /\.(js|css|woff2?|svg|png|jpe?g|webp|avif|gif|pdf|mp3|mp4)$/i.test(file))
    .map(file => "/" + file.replaceAll("\\", "/"));
  assert.deepEqual(resources.filter(path => !state.paths.includes(path)), []);
  assert.ok(state.images);
  assert.ok(state.fonts.length && state.fonts.every(status => status === "loaded"));
  assert.ok(state.audio >= 1);
});

test("a pending PDF keeps the page locked even on a slow connection", async t => {
  const page = await openPage(t);
  let release;
  const pending = new Promise(resolve => { release = resolve; });
  await page.route(/\.pdf$/, async route => {
    await pending;
    await route.continue();
  });
  await page.goto(url);
  await page.getByRole("button", { name: "Retry loading" }).waitFor({ timeout: 18000 });
  assert.ok(await page.locator("progress").evaluate(bar => bar.value < 100));
  assert.ok(await page.locator("#root > [inert] main").count());
  assert.ok(await page.locator("audio").evaluate(audio => audio.paused));
  release();
  await page.waitForSelector(ready);
});

for (const [label, pattern] of [
  ["graduation photo", /\/wisuda-.*\.jpg$/],
  ["stylesheet", /\/index-.*\.css$/],
  ["font", /\.woff2$/],
  ["interactive module", /\/AIChatBox-.*\.js$/],
  ["music", /\.mp3$/],
]) {
  test(`failed ${label} blocks entry until a successful retry`, async t => {
    const page = await openPage(t);
    await page.route(pattern, route => route.fulfill({ status: 404 }));
    await page.goto(url);
    await page.waitForSelector('[data-phase="failed"]');
    assert.ok(await page.locator("progress").evaluate(bar => bar.value < 100));
    assert.ok(await page.locator("#root > [inert] main").count());
    await page.unroute(pattern);
    await page.getByRole("button", { name: "Retry loading" }).click();
    await page.waitForSelector(ready);
  });
}
