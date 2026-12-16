import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const newRoutes = [
  { path: "/overview", heading: "Dharshan R." },
  { path: "/about", heading: "Building across code, AI," },
  { path: "/skills", heading: "Technical Skills." },
  { path: "/artificial-intelligence", heading: "Artificial Intelligence" },
  { path: "/software-engineering", heading: "Software Engineering" },
  { path: "/cloud-devops", heading: "Cloud Infrastructure" },
  { path: "/education", heading: "Education" },
  { path: "/achievements", heading: "Hackathons" },
  { path: "/labs", heading: "Technical Labs." },
  { path: "/contact", heading: "Let’s connect." },
];

test("renders all multidisciplinary routes cleanly without errors or horizontal overflow", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));

  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 860 });
    for (const route of newRoutes) {
      await page.goto(route.path);
      await expect(page.getByRole("heading", { level: 1 })).toContainText(
        route.heading,
      );
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBeTruthy();
    }
  }

  expect(errors).toEqual([]);
});

test("hero carousel switches across AI, Software Engineering, and Cloud 3D scenes", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");

  const caption = page.locator(".scene-caption");
  await expect(caption).toContainText("Building Intelligent Systems.");

  const hero = page.locator(".viewer.hero");
  await expect(hero.locator("canvas")).toBeVisible({ timeout: 25000 });
  await hero.getByLabel("Next view").click();
  await expect(caption).toContainText("Crafting Digital Experiences.");

  await hero.getByLabel("Next view").click();
  await expect(caption).toContainText("Engineering the Cloud.");
});

test("Expertise dropdown, Overview mobile drawer, and filterable pages work via keyboard and click", async ({
  page,
}) => {
  await page.goto("/");
  const expertiseBtn = page.getByRole("button", { name: "Expertise" });
  await expertiseBtn.click();
  await expect(page.locator("#expertise-menu")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(expertiseBtn).toBeFocused();

  await expertiseBtn.click();
  await page
    .locator("#expertise-menu")
    .getByRole("link", { name: /Artificial Intelligence/i })
    .click();
  await expect(page).toHaveURL("/artificial-intelligence");

  await page.goto("/skills");
  await page.getByLabel("Search skills").fill("HMAC-SHA256");
  await expect(page.locator(".skill-matrix-grid")).toContainText(
    "Signed Evidence Verification",
  );

  await page.goto("/projects");
  await page.getByRole("button", { name: "Hackathons" }).click();
  await expect(page.locator(".additional-projects")).toContainText(
    "Samsung Fold / Flip Landing Page",
  );

  await page.goto("/labs");
  await page
    .getByRole("button", { name: "Observability & Incident RCA" })
    .click();
  await expect(page.locator(".labs-grid")).toContainText(
    "CrashLoopBackOff Investigation",
  );

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/overview");
  const drawerBtn = page.getByRole("button", { name: /Portfolio sections/i });
  await drawerBtn.click();
  await expect(page.locator("#dash-drawer")).toBeVisible();
  await page
    .locator("#dash-drawer")
    .getByRole("link", { name: "Education" })
    .click();
  await expect(page).toHaveURL("/education");
});

test("Solar theme styling and WCAG 2.2 AA contrast across dashboard and key routes", async ({
  page,
}) => {
  for (const route of [
    "/overview",
    "/skills",
    "/projects",
    "/artificial-intelligence",
    "/cloud-devops",
    "/labs",
  ]) {
    await page.goto(route);
    await expect(page.locator("html")).toHaveAttribute("data-palette", "solar");
    await expect(page.locator("html")).not.toHaveClass(/dark/);
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual(
      [],
    );
  }
});
