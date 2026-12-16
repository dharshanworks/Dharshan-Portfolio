import { afterEach, expect, it, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, fireEvent } from "@testing-library/react";
import { projects } from "@/config/projects";
import { profile } from "@/config/portfolio";
import Resume from "@/app/resume/page";
import Pipeline from "@/components/Pipeline";
import Trace from "@/components/Trace";
import Diagram from "@/components/Diagram";
import ConsoleScreens from "@/components/ConsoleScreens";
import { CopyEmail } from "@/components/Nav";
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
it("keeps case studies unique and attached to the verified account", () => {
  expect(new Set(projects.map((p) => p.slug)).size).toBe(3);
  projects.forEach((p) => {
    expect(p.repo.startsWith(profile.github + "/")).toBe(true);
    expect(p.flow).toHaveLength(3);
  });
  expect(projects.filter((p) => p.stage).map((p) => p.slug)).toEqual([
    "agentshield",
  ]);
});
it("explains the selected part of document processing", () => {
  const { container } = render(<Pipeline />);
  const nodes = container.querySelector(".pipeline-nodes") as HTMLElement;
  expect(nodes.style.getPropertyValue("--progress")).toBe("0.5");
  fireEvent.click(screen.getByRole("button", { name: "PDF" }));
  expect(screen.getByText(/Kafka consumer/)).toBeInTheDocument();
  expect(nodes.style.getPropertyValue("--progress")).toBe("0");
  fireEvent.click(screen.getByRole("button", { name: "Groq" }));
  expect(screen.getByText(/contextual answer/)).toBeInTheDocument();
  expect(nodes.style.getPropertyValue("--progress")).toBe("1");
});
it("renders a readable resume with project links and gates the download on configuration", () => {
  const { rerender } = render(<Resume />);
  expect(screen.getByText(profile.school)).toBeVisible();
  projects.forEach((p) =>
    expect(screen.getByText(p.name)).toHaveAttribute(
      "href",
      "/projects/" + p.slug,
    ),
  );
  if (!profile.pdf) expect(screen.queryByText("Download PDF")).toBeNull();
  const original = profile.pdf;
  try {
    profile.pdf = "/example.pdf";
    rerender(<Resume />);
    expect(screen.getByText("Download PDF")).toHaveAttribute("download");
  } finally {
    profile.pdf = original;
  }
});
it("confirms copying only after clipboard success", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  });
  render(<CopyEmail email="test@example.org" />);
  fireEvent.click(screen.getByRole("button", { name: "Copy email" }));
  expect(await screen.findByText("Copied")).toBeVisible();
  expect(writeText).toHaveBeenCalledWith("test@example.org");
});
it("supports interactive traces, architecture paths, and AgentShield screen switching", () => {
  render(<Trace variant="ai-knowledgeops" />);
  fireEvent.click(screen.getByRole("button", { name: "Index" }));
  expect(screen.getByText(/FAISS indexes the embeddings/)).toBeInTheDocument();

  cleanup();
  render(
    <Diagram
      title="System architecture"
      rows={[
        ["React", "FastAPI"],
        ["FastAPI", "Redis"],
      ]}
    />,
  );
  fireEvent.click(screen.getByRole("button", { name: /FastAPI.*Redis/i }));
  expect(screen.getByText(/Path 02 · 02 nodes/)).toBeInTheDocument();

  cleanup();
  render(<ConsoleScreens />);
  fireEvent.click(screen.getByRole("button", { name: "Trace" }));
  expect(
    screen.getByText(/Project screenshots · Trace & Timeline/),
  ).toBeInTheDocument();
});
