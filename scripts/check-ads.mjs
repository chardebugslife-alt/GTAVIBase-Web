#!/usr/bin/env node
/**
 * Checks that every ad slot asks for its own ad on every page view, including
 * when a reader moves between pages without a full reload.
 *
 * It drives headless Chrome through the site at three screen sizes. Google's ad
 * script is swapped for a stand-in and all ad and analytics hosts are blocked,
 * so no real ad is requested and nothing counts as invalid traffic. The
 * stand-in answers about a third of requests with "unfilled", as Google does.
 *
 * It tests our side only: whether Google has an ad to show for a request is up
 * to Google, and a slot it leaves unfilled is hidden (src/app/globals.css).
 *
 * Usage: npm run check:ads                        (the live site)
 *        npm run check:ads http://localhost:4173  (a local build: npm run
 *                                                  build:vinext && npm run
 *                                                  start:vinext)
 * Needs Node 22+ and Google Chrome (set CHROME to its path if not on macOS).
 */
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const origin = (process.argv[2] || "https://www.gtavibase.com").replace(/\/+$/, "");
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const SCREENS = {
  desktop: { width: 1600, height: 1000, deviceScaleFactor: 1, mobile: false },
  laptop: { width: 1200, height: 800, deviceScaleFactor: 1, mobile: false },
  phone: { width: 390, height: 844, deviceScaleFactor: 3, mobile: true },
};
/** Followed in order by clicking links. Includes an article-to-article move,
 *  an ad-free page and the map, which has no top banner. */
const ROUTE = [
  "/how-to", "/how-to/repair-vehicle", "BACK", "/how-to/jet-ski-dog-location", "/weapons",
  "/money", "/privacy", "/vehicles", "/map", "/easter-eggs", "/news", "/",
];
const BLOCKED = [
  "googlesyndication.com", "doubleclick.net", "googletagmanager.com", "google-analytics.com",
  "fundingchoicesmessages.google.com", "adtrafficquality.google",
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Behaves like adsbygoogle.js: each push fills the first unfilled <ins>. */
const STAND_IN = `(() => {
  if (window.__ads) return;
  const queued = window.adsbygoogle || [];
  let n = 0;
  window.__ads = { errors: [] };
  const push = () => {
    const ins = document.querySelector("ins.adsbygoogle:not([data-adsbygoogle-status])");
    if (!ins) return void __ads.errors.push(location.pathname + ": request with no free slot");
    ins.setAttribute("data-adsbygoogle-status", "done");
    if (!ins.offsetWidth) return void __ads.errors.push(location.pathname + ": slot has no width");
    ins.dataset.askedOn = location.pathname;
    const filled = ++n % 3 !== 1;
    setTimeout(() => {
      ins.setAttribute("data-ad-status", filled ? "filled" : "unfilled");
      if (filled) ins.appendChild(document.createElement("div")).style.height = "90px";
    }, 150);
  };
  window.adsbygoogle = { loaded: true, push };
  queued.forEach(push);
})();`;

const AUDIT = `(() => {
  const slots = [...document.querySelectorAll('aside[aria-label="Advertisement"] > ins')]
    .filter((i) => i.offsetWidth > 0 || i.dataset.adStatus === "unfilled");
  return {
    path: location.pathname,
    slots: slots.length,
    never: slots.filter((i) => !i.dataset.askedOn).length,
    old: slots.filter((i) => i.dataset.askedOn && i.dataset.askedOn !== location.pathname).length,
    reloaded: !window.__sameVisit,
  };
})()`;

async function checkScreen(name) {
  const profile = mkdtempSync(join(tmpdir(), "check-ads-"));
  const chrome = spawn(CHROME, [
    "--headless=new", "--disable-gpu", "--no-first-run", "--remote-debugging-port=0",
    `--user-data-dir=${profile}`,
    `--host-resolver-rules=${BLOCKED.map((h) => `MAP *${h} 0.0.0.0`).join(", ")}`,
    "about:blank",
  ], { stdio: ["ignore", "ignore", "pipe"] });
  try {
    const wsUrl = await new Promise((resolve, reject) => {
      let log = "";
      chrome.once("error", reject);
      chrome.once("exit", () => reject(new Error(`Chrome did not start:\n${log}`)));
      chrome.stderr.on("data", (d) => {
        log += d;
        const m = log.match(/ws:\/\/\S+/);
        if (m) resolve(m[0]);
      });
    });
    const ws = new WebSocket(wsUrl);
    await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
    const waiting = new Map();
    let id = 0;
    const call = (method, params = {}, sessionId) =>
      new Promise((resolve, reject) => {
        waiting.set(++id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params, sessionId }));
      });
    const { targetId } = await (async () => {
      ws.onmessage = ({ data }) => {
        const m = JSON.parse(data);
        if (m.id) {
          const w = waiting.get(m.id);
          waiting.delete(m.id);
          if (m.error) w.reject(new Error(m.error.message));
          else w.resolve(m.result);
        } else if (m.method === "Fetch.requestPaused") answer(m.sessionId, m.params);
      };
      return call("Target.createTarget", { url: "about:blank" });
    })();
    const { sessionId } = await call("Target.attachToTarget", { targetId, flatten: true });
    const send = (method, params) => call(method, params, sessionId);
    async function answer(session, { requestId, request }) {
      const reply = request.url.includes("/adsbygoogle.js")
        ? ["Fetch.fulfillRequest", {
            requestId, responseCode: 200, body: Buffer.from(STAND_IN).toString("base64"),
            responseHeaders: [
              { name: "content-type", value: "text/javascript" },
              { name: "access-control-allow-origin", value: "*" },
            ],
          }]
        : ["Fetch.failRequest", { requestId, errorReason: "BlockedByClient" }];
      // The page may have moved on before the answer arrives.
      await call(...reply, session).catch(() => {});
    }
    const run = async (expression) => {
      const r = await send("Runtime.evaluate", { expression, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description);
      return r.result.value;
    };
    const until = async (expression) => {
      for (let i = 0; i < 80; i++) {
        if (await run(expression).catch(() => false)) return true;
        await sleep(150);
      }
      return false;
    };

    await send("Page.enable");
    await send("Fetch.enable", { patterns: BLOCKED.map((h) => ({ urlPattern: `*${h}*` })) });
    await send("Emulation.setDeviceMetricsOverride", SCREENS[name]);
    await send("Page.navigate", { url: `${origin}/` });
    if (!(await until("document.readyState === 'complete' && !!window.__ads")))
      throw new Error(`${origin} did not load, or it carries no AdSense script`);
    // Phones place their in-content banners 400ms after the page settles.
    const SETTLE = 1600;
    await sleep(SETTLE);
    await run("window.__sameVisit = true");

    const views = [await run(AUDIT)];
    const trail = ["/"];
    for (const step of ROUTE) {
      let to = step;
      if (step === "BACK") {
        trail.pop();
        to = trail.at(-1);
        await run("history.back()");
      } else {
        trail.push(to);
        if (!(await run(`(() => { const a = document.querySelector('a[href="${to}"]'); a?.click(); return !!a; })()`))) {
          views.push({ path: to, problem: "no link to this page" });
          continue;
        }
      }
      if (!(await until(`location.pathname === ${JSON.stringify(to)}`))) {
        views.push({ path: to, problem: "did not open" });
        continue;
      }
      await sleep(SETTLE);
      views.push(await run(AUDIT));
    }
    if (name === "laptop") {
      // Widen the window: the side rails appear and must ask for their ads.
      await send("Emulation.setDeviceMetricsOverride", SCREENS.desktop);
      await sleep(800);
      views.push({ ...(await run(AUDIT)), path: "/ (window widened)" });
    }
    const errors = await run("__ads.errors");
    ws.close();
    return { name, views, errors };
  } finally {
    chrome.removeAllListeners("exit");
    const gone = new Promise((r) => chrome.once("exit", r));
    if (chrome.exitCode === null && chrome.kill()) await gone;
    rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
  }
}

const results = await Promise.all(Object.keys(SCREENS).map(checkScreen));
let failed = 0;
console.log(`Ad slots on ${origin}`);
for (const { name, views, errors } of results) {
  console.log(`\n${name}`);
  for (const v of views) {
    const problem = v.problem
      || [v.never && `${v.never} never asked for an ad`, v.old && `${v.old} still on an earlier page's request`]
        .filter(Boolean).join(", ");
    if (problem) failed++;
    console.log(`  ${problem ? "FAIL" : "ok  "} ${v.path.padEnd(32)} ${v.slots ?? "-"} slots${v.reloaded ? " (full reload)" : ""}${problem ? `: ${problem}` : ""}`);
  }
  for (const e of new Set(errors)) { failed++; console.log(`  FAIL ${e}`); }
}
console.log(failed ? `\n${failed} problem(s) found.` : "\nEvery slot asked for its own ad on every page view.");
// Exit outright: a DevTools socket cut off mid-close can keep Node alive.
process.exit(failed ? 1 : 0);
