import { profile as p, achievements } from "@/config/portfolio";
import { skills } from "@/config/skills";
import { additionalProjects, projects } from "@/config/projects";
import { meta } from "@/config/site";
import Link from "next/link";
import { Download, ArrowUpRight, ArrowRight } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";

export const metadata = meta(
  "/resume",
  "Resume | Dharshan R",
  p.description,
);

export default function Resume() {
  return (
    <PageTransition>
      <article className="wrap space inner resume">
        <div className="label">Resume</div>
        <h1>
          {p.name}
          <span>.</span>
        </h1>
        <strong>{p.role}</strong>
        <p>{p.location}</p>
        <div className="connect">
          <a href={p.github}>
            GitHub
            <ArrowUpRight />
          </a>
          <a href={p.linkedin}>
            LinkedIn
            <ArrowUpRight />
          </a>
          <a href={p.leetcode}>
            LeetCode
            <ArrowUpRight />
          </a>
          <Link href="/overview" className="textlink">
            Dashboard
            <ArrowRight />
          </Link>
          {p.pdf && (
            <a href={p.pdf} download>
              Download PDF
              <Download />
            </a>
          )}
        </div>
        {p.pdf && (
          <object data={p.pdf} type="application/pdf" aria-label="PDF resume">
            <a href={p.pdf}>Open resume</a>
          </object>
        )}
        <p>{p.description}</p>
        <h2>Education</h2>
        <strong>
          {p.degree} · {p.batch}
        </strong>
        <p>{p.school}</p>
        <h2>Projects</h2>
        {projects.map((item) => (
          <div key={item.slug}>
            <Link
              className="textlink"
              href={"/projects/" + item.slug}
              transitionTypes={["nav-forward"]}
            >
              {item.name}
              <ArrowUpRight />
            </Link>
            <p>{item.summary}</p>
          </div>
        ))}
        {additionalProjects.map((item) => (
          <div key={item.slug}>
            <Link className="textlink" href={"/projects#" + item.slug}>
              {item.name}
              <ArrowUpRight />
            </Link>
            <p>{item.summary}</p>
          </div>
        ))}
        <h2>Technical skills</h2>
        {skills.map(([category, list]) => (
          <p key={category}>
            <strong>{category}</strong> · {list.map(([name]) => name).join(", ")}
          </p>
        ))}
        <h2>Achievements</h2>
        {achievements.map((a) => (
          <p key={a.title}>
            <strong>{a.title}</strong> · {a.result}
          </p>
        ))}
      </article>
    </PageTransition>
  );
}
