import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { projects } from "../src/config/projects";
import { profile } from "../src/config/portfolio";
test.use({ reducedMotion: "reduce" });
const problems = new WeakMap<object, string[]>();
test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  problems.set(page, errors);
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));
});
test.afterEach(async ({ page }) => {
  expect(problems.get(page)).toEqual([]);
});
for (const width of [360, 390, 768, 1024, 1440, 1920]) {
  test("responsive homepage at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 880 });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Cloud",
    );
    await expect(page.locator("canvas")).toHaveCount(0);
    await expect(page.locator(".hero .still")).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    expect(
      await page
        .locator(".copy h1")
        .evaluate(
          (el) =>
            el.getBoundingClientRect().bottom <=
            document.querySelector(".lead")!.getBoundingClientRect().top,
        ),
    ).toBe(true);
    await page.getByRole("button", { name: "Containerization" }).click();
    await expect(page.locator(".step-detail")).toContainText("Docker");
    await expect(page.locator("footer a").first()).toHaveAttribute(
      "href",
      profile.linkedin,
    );
    if (profile.email)
      await expect(page.locator('a[href^="mailto:"]')).toHaveAttribute(
        "href",
        "mailto:" + profile.email,
      );
  });
}
test("desktop keyboard, navigation and theme persistence", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByText("Skip to content")).toBeFocused();
  await page.getByRole("link", { name: "Skills", exact: true }).click();
  await expect(page.locator("#skills h2")).toBeInViewport();
  await page.getByLabel("Toggle color theme").click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.getByLabel("Toggle color theme").click();
  await expect(page.locator("html")).toHaveClass(/light/);
});
test("mobile menu returns focus and navigates", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu" });
  await menu.click();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await page.locator("#mobile").getByText("Contact").click();
  await expect(page.locator("footer h2")).toBeInViewport();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
});
test("project gallery, case studies, repository links and resume", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await page.getByText("Explore My Work").click();
  await page.getByText("All projects").click();
  for (const project of projects) {
    await page.getByRole("link", { name: project.name, exact: true }).click();
    await expect(page).toHaveURL("/projects/" + project.slug);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      project.name,
    );
    await expect(
      page.getByRole("link", { name: "Repository", exact: true }),
    ).toHaveAttribute("href", project.repo);
    if (project.stage) {
      await page.getByRole("button", { name: "Block", exact: true }).click();
      await expect(page.locator(".trace")).toContainText(
        "active version stays",
      );
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    await page.getByText("All projects").click();
  }
  await page.locator("header").getByText("Resume").click();
  await expect(page.getByText(profile.school)).toBeVisible();
  if (profile.pdf) {
    const download = page.waitForEvent("download");
    await page.getByText("Download PDF").click();
    expect((await download).suggestedFilename()).toMatch(/\.pdf$/i);
  } else await expect(page.locator("[download]")).toHaveCount(0);
});
test("accessible color and document structure", async ({ page }) => {
  await page.goto("/");
  for (const theme of ["light", "dark"]) {
    if (theme === "dark") await page.getByLabel("Toggle color theme").click();
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual(
      [],
    );
  }
});
test.describe("animation enabled", () => {
  test.use({ reducedMotion: "no-preference" });
  test("mobile loads the real scene on demand", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const hero = page.locator(".viewer.hero");
    await expect(hero.locator("canvas")).toHaveCount(0);
    await hero.getByRole("button", { name: "View in 3D" }).click();
    await expect(hero.getByLabel("Pause animation")).toBeVisible({
      timeout: 25000,
    });
  });
  test("WebGL unavailability keeps a real image and links", async ({
    page,
  }) => {
    await page.addInitScript(() =>
      Object.defineProperty(window, "WebGL2RenderingContext", {
        value: undefined,
      }),
    );
    await page.goto("/");
    await expect(page.locator(".hero .still")).toBeVisible();
    const image = await page.request.get("/images/hero.webp");
    expect(image.ok()).toBe(true);
    await expect(page.locator("canvas")).toHaveCount(0);
    await expect(page.getByText("Explore My Work")).toBeVisible();
  });
  test("3D controls change view, pause and unload offscreen", async ({
    page,
  }) => {
    await page.goto("/");
    const scene = page.locator(".viewer.hero");
    await expect(scene.locator("canvas")).toBeVisible({ timeout: 25000 });
    await scene.getByLabel("Next view").click();
    await expect(scene.locator(".mono")).toContainText("02");
    await scene.getByLabel("Pause animation").click();
    await expect(scene.getByLabel("Play animation")).toBeVisible();
    await page.evaluate(() =>
      window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
    );
    await expect(scene.locator("canvas")).toHaveCount(0);
  });
});
