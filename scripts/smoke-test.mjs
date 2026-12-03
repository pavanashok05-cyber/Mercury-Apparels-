import { chromium } from "playwright-core";
import { existsSync } from "node:fs";

const baseUrl = process.env.BASE_URL ?? "http://127.0.0.1:5173";
const chromeCandidates = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const executablePath = chromeCandidates.find((path) => existsSync(path));

if (!executablePath) {
  console.error("No Chrome/Chromium found. Set CHROME_PATH to run this test.");
  process.exit(1);
}

const failures = [];
const checks = [];

function check(condition, message) {
  if (condition) {
    checks.push(message);
  } else {
    failures.push(message);
  }
}

const browser = await chromium.launch({ executablePath, headless: true });

async function inspectPage(page, path, label, { expectH1 = true } = {}) {
  const errors = [];
  const failedRequests = [];
  const onConsole = (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  };
  const onPageError = (error) => errors.push(error.message);
  const onResponse = (response) => {
    if (response.status() >= 400) {
      failedRequests.push(`${response.status()} ${response.url()}`);
    }
  };

  page.on("console", onConsole);
  page.on("pageerror", onPageError);
  page.on("response", onResponse);

  await page.goto(`${baseUrl}${path}`, {
    waitUntil: "domcontentloaded",
    timeout: 30000,
  });
  await page.waitForTimeout(500);

  const h1 = await page.locator("h1").first().textContent().catch(() => null);
  if (expectH1) {
    check(Boolean(h1?.trim()), `${label}: h1 is present`);
  }

  await page.evaluate(async () => {
    const step = Math.max(window.innerHeight * 0.75, 500);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(700);

  const metrics = await page.evaluate(() => ({
    overflow:
      document.documentElement.scrollWidth - document.documentElement.clientWidth,
    brokenImages: Array.from(document.images)
      .filter((image) => image.complete && image.naturalWidth === 0)
      .map((image) => image.getAttribute("src")),
  }));

  check(metrics.overflow <= 2, `${label}: no horizontal overflow`);
  check(
    metrics.brokenImages.length === 0,
    `${label}: no broken images${
      metrics.brokenImages.length
        ? ` (${metrics.brokenImages.join(", ")})`
        : ""
    }`,
  );
  check(errors.length === 0, `${label}: no console/page errors`);
  check(
    failedRequests.length === 0,
    `${label}: no failed network requests${
      failedRequests.length ? ` (${failedRequests.join(", ")})` : ""
    }`,
  );

  if (errors.length) {
    failures.push(`${label}: errors → ${errors.join(" | ")}`);
  }
  if (failedRequests.length) {
    failures.push(`${label}: failed requests → ${failedRequests.join(" | ")}`);
  }

  page.off("console", onConsole);
  page.off("pageerror", onPageError);
  page.off("response", onResponse);

  return h1?.trim() ?? "";
}

const enquiryEmail = `smoke-${Date.now()}@example.com`;

const publicRoutes = [
  "/",
  "/about",
  "/manufacturing",
  "/products",
  "/products/indigo-straight",
  "/production-process",
  "/quality-control",
  "/gallery",
  "/bulk-orders",
  "/contact",
];

const desktop = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
});
const desktopPage = await desktop.newPage();

for (const route of publicRoutes) {
  await inspectPage(desktopPage, route, `desktop ${route}`);
}

await desktopPage.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
await desktopPage.screenshot({
  path: "smoke-home-desktop.png",
  fullPage: false,
});
await desktopPage.goto(`${baseUrl}/products`, { waitUntil: "networkidle" });
await desktopPage.screenshot({
  path: "smoke-products-desktop.png",
  fullPage: false,
});

await desktopPage.goto(`${baseUrl}/contact`, { waitUntil: "domcontentloaded" });
await desktopPage.fill("#enquiry-name", "Smoke Tester");
await desktopPage.fill("#enquiry-company", "Smoke Test Studio");
await desktopPage.fill("#enquiry-email", enquiryEmail);
await desktopPage.fill("#enquiry-country", "United Kingdom");
await desktopPage.fill("#enquiry-message", "Automated smoke test enquiry.");
await desktopPage.locator('form button[type="submit"]').click();
await desktopPage
  .getByText("Enquiry received")
  .waitFor({ timeout: 10000 })
  .catch(() => {});
check(
  (await desktopPage.getByText("Enquiry received").count()) > 0,
  "contact form: enquiry submits successfully",
);

await inspectPage(desktopPage, "/admin/login", "admin login", {
  expectH1: false,
});
await desktopPage.fill("#admin-email", "admin@mercuryapparels.com");
await desktopPage.fill("#admin-password", "mercury123");
await desktopPage.click('button[type="submit"]');
await desktopPage.waitForURL("**/admin", { timeout: 10000 });
await desktopPage.waitForTimeout(600);
check(
  desktopPage.url().endsWith("/admin"),
  "admin login: demo credentials sign in successfully",
);

for (const route of [
  "/admin",
  "/admin/products",
  "/admin/products/new",
  "/admin/enquiries",
  "/admin/content",
  "/admin/media",
]) {
  await inspectPage(desktopPage, route, `admin ${route}`, { expectH1: false });
}

await desktopPage.goto(`${baseUrl}/admin/enquiries`, {
  waitUntil: "domcontentloaded",
});
await desktopPage.waitForTimeout(500);
await desktopPage.getByText("Smoke Tester", { exact: true }).first().click();
await desktopPage.waitForTimeout(250);
check(
  (await desktopPage.locator("body").innerText())
    .toLowerCase()
    .includes(enquiryEmail.toLowerCase()),
  "admin enquiries: submitted enquiry appears",
);

await desktopPage.goto(`${baseUrl}/admin/products/new`, {
  waitUntil: "domcontentloaded",
});
await desktopPage.fill(
  'input[placeholder="e.g. The Indigo Straight"]',
  "Smoke Test Jean",
);
await desktopPage.fill(
  'textarea[placeholder^="Describe the fit"]',
  "Automated smoke test product.",
);
await desktopPage.fill(
  'input[placeholder="/images/denim-texture.jpg or https://..."]',
  "/images/jeans-studio.jpg",
);
await desktopPage.getByRole("button", { name: "Straight fit", exact: true }).click();
await desktopPage
  .getByRole("button", { name: "Save product" })
  .first()
  .click();
await desktopPage.waitForURL("**/admin/products", { timeout: 10000 });
await desktopPage.waitForTimeout(500);
check(
  (await desktopPage.locator("body").innerText()).includes("Smoke Test Jean"),
  "admin products: new product saves",
);

await desktopPage.goto(`${baseUrl}/products/smoke-test-jean`, {
  waitUntil: "domcontentloaded",
});
await desktopPage.waitForTimeout(500);
check(
  (await desktopPage.locator("h1").first().innerText())
    .toLowerCase()
    .includes("smoke test jean"),
  "public product page: newly published product renders",
);

await desktop.close();

const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 1,
  isMobile: true,
  hasTouch: true,
});
const mobilePage = await mobile.newPage();

for (const route of ["/", "/products", "/products/indigo-straight", "/contact"]) {
  await inspectPage(mobilePage, route, `mobile ${route}`);
}

await mobilePage.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
await mobilePage.screenshot({
  path: "smoke-home-mobile.png",
  fullPage: false,
});

await mobile.close();

for (const width of [768, 1024]) {
  const tablet = await browser.newContext({
    viewport: { width, height: 900 },
    deviceScaleFactor: 1,
  });
  const tabletPage = await tablet.newPage();
  for (const route of ["/", "/products", "/gallery", "/contact"]) {
    await inspectPage(tabletPage, route, `${width}px ${route}`);
  }
  await tablet.close();
}

await browser.close();

console.log(`\n${checks.length} checks passed.`);
if (failures.length) {
  console.error(`\n${failures.length} failure(s):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log("All smoke checks passed.");
