import { afterEach, expect, it, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, fireEvent, within } from "@testing-library/react";

vi.mock("next/navigation", () => ({
  usePathname: () => "/overview",
  useSearchParams: () => new URLSearchParams(),
}));

import { themes } from "@/config/themes";
import { labs } from "@/config/labs";
import { additionalProjects, projects } from "@/config/projects";
import SkillsExplorer from "@/components/SkillsExplorer";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import LabsClient from "@/components/LabsClient";
import Overview from "@/app/overview/page";

afterEach(() => {
  cleanup();
});

it("defines only the Solar editorial theme with warm amber 3D tokens", () => {
  expect(themes.map((t) => t.id)).toEqual(["solar"]);
  expect(themes[0].mode).toBe("light");
  expect(themes[0].surface).toBe("#fdfaf3");
});

it("filters skills by search query, category, and classification level", () => {
  render(<SkillsExplorer />);
  const input = screen.getByLabelText("Search skills");
  fireEvent.change(input, { target: { value: "HMAC-SHA256" } });
  expect(
    screen.getByText(/Signed Evidence Verification/i),
  ).toBeInTheDocument();

  fireEvent.change(input, { target: { value: "" } });
  fireEvent.click(screen.getByRole("button", { name: "Currently learning" }));
  expect(screen.getByText("Helm")).toBeInTheDocument();
  expect(screen.queryByText("Java")).toBeNull();
});

it("filters flagship and additional projects across categories", () => {
  render(<ProjectsExplorer />);
  expect(
    screen.getByText(
      `Showing ${projects.length + additionalProjects.length} projects in All Projects`,
    ),
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Hackathons" }));
  expect(screen.getByText("AgentShield")).toBeInTheDocument();
  expect(
    screen.getByText("Samsung Fold / Flip Landing Page"),
  ).toBeInTheDocument();
  expect(screen.queryByText("CloudCart")).toBeNull();
});

it("filters verified GitHub labs by status and domain", () => {
  render(<LabsClient />);
  fireEvent.click(screen.getByRole("button", { name: "Completed" }));
  expect(screen.getByText("AWS DevOps Handbook")).toBeInTheDocument();

  fireEvent.click(
    within(screen.getByRole("group", { name: "Lab status" })).getByRole(
      "button",
      { name: "All" },
    ),
  );
  fireEvent.click(
    screen.getByRole("button", { name: "Observability & Incident RCA" }),
  );
  expect(
    screen.getByText("CrashLoopBackOff Investigation"),
  ).toBeInTheDocument();
  expect(labs.length).toBeGreaterThanOrEqual(10);
});

it("renders the Overview dashboard with verified portfolio counts", () => {
  render(<Overview />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Dharshan R.",
  );
  expect(screen.getByText("Core engineering domains")).toBeInTheDocument();
  expect(screen.getByText("Featured case studies")).toBeInTheDocument();
});
