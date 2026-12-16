import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("hero responds to live motion preferences and retains the selected view", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const hero = page.locator(".viewer.hero");
  await hero.getByLabel("Pause animation").click();
  await hero.getByLabel("Previous view").click();
  await expect(hero.locator(".mono")).toContainText("03");
  await expect(hero.getByLabel("Play animation")).toBeVisible();

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(hero.locator("canvas")).toHaveCount(0);
  await expect(hero.locator(".still")).toHaveCSS("opacity", "1");
  await expect(page.locator(".copy h1 span").first()).toHaveCSS(
    "animation-name",
    "none",
  );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(hero.getByLabel("Play animation")).toBeVisible();
  await expect(hero.locator(".mono")).toContainText("03");
  await hero.getByLabel("Next view").click();
  await expect(hero.locator(".mono")).toContainText("01");
  await hero.getByLabel("Next view").focus();
  await page.keyboard.press("ArrowRight");
  await expect(hero.locator(".mono")).toContainText("02");
  await page.keyboard.press("ArrowLeft");
  await expect(hero.locator(".mono")).toContainText("01");
});

test("active underline follows keyboard section navigation", async ({
  page,
}) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });
  for (const name of ["About", "Skills", "Contact"]) {
    const link = nav.getByRole("link", { name });
    await link.press("Enter");
    await expect(link).toHaveAttribute("aria-current", "location");
    await expect(link.locator(".active-line")).toBeVisible();
    await expect(nav.locator(".active-line")).toHaveCount(1);
  }
});

test("scroll progress, pipeline halo, theme transition and case study navigation respect motion preferences", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");

  await expect(page.locator(".scroll-progress")).toHaveCSS("display", "block");

  await page.getByLabel("Toggle color theme").click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await expect(page.locator("html")).not.toHaveAttribute(
    "data-theme-transition",
    "true",
  );
  await page.getByLabel("Toggle color theme").click();
  await expect(page.locator("html")).toHaveClass(/light/);
  await expect(page.locator("html")).not.toHaveAttribute(
    "data-theme-transition",
    "true",
  );

  await page.getByRole("button", { name: "Containerization" }).click();
  await expect(page.locator(".step-detail")).toContainText("Docker");
  await expect(page.locator(".steps .step-halo")).toHaveCount(1);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".scroll-progress")).toHaveCSS("display", "none");
  await expect(page.locator(".pipeline-pulse")).toHaveCSS(
    "animation-name",
    "none",
  );

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page
    .locator(".gallery article")
    .first()
    .getByRole("link", { name: "Case study" })
    .click();
  await expect(page).toHaveURL("/projects/agentshield");
  await expect(page.locator(".scope-strip")).toContainText("AWS Staging");
  await page.getByRole("button", { name: "Trace" }).click();
  await expect(page.locator(".console-showcase small")).toContainText(
    "Trace & Timeline",
  );
  await page.getByRole("button", { name: "Block", exact: true }).click();
  await expect(page.locator(".trace .track-halo")).toHaveCount(1);
  await expect(page.locator(".trace")).toContainText("active version stays");
  await page.locator(".diagram-row").nth(1).click();
  await expect(page.locator(".diagram-head .mono")).toContainText("Path 02");

  await page.goto("/projects/ai-knowledgeops");
  await page.getByRole("button", { name: "Index" }).click();
  await expect(page.locator(".trace")).toContainText(
    "FAISS indexes the embeddings",
  );

  for (const route of ["/projects/agentshield", "/projects/ai-knowledgeops"]) {
    await page.goto(route);
    await page.locator(".diagram").scrollIntoViewIfNeeded();
    for (const theme of ["light", "dark"]) {
      if (theme === "dark") await page.getByLabel("Toggle color theme").click();
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual(
        [],
      );
    }
    await page.getByLabel("Toggle color theme").click();
  }

  await page.setViewportSize({ width: 390, height: 844 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();

  expect(errors).toEqual([]);
});
