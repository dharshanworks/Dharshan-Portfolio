import { projects } from "@/config/projects";
import { meta } from "@/config/site";
import { Art, Tags } from "@/components/Gallery";
import { notFound } from "next/navigation";
import Link from "next/link";
import Trace from "@/components/Trace";
import { ArrowLeft, ArrowUpRight, ArrowRight } from "lucide-react";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function get({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await get(props);
  return meta("/projects/" + p.slug, p.name + " | Dharshan R", p.summary);
}
export default async function Study(props: Props) {
  const p = await get(props),
    next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className="wrap space inner study">
      <Link className="textlink" href="/projects">
        <ArrowLeft />
        All projects
      </Link>
      <h1>
        {p.name}
        <span>.</span>
      </h1>
      <p>{p.title}</p>
      <div className="flex gap-6 flex-wrap my-8">
        <a className="button primary" href={p.repo}>
          Repository <ArrowUpRight />
        </a>
        {p.stage && (
          <a className="button" href={p.stage}>
            AWS staging <ArrowUpRight />
          </a>
        )}
      </div>
      <Art project={p} detail />
      <div className="story">
        <div className="label">The problem</div>
        <div>
          <h2>{p.question}</h2>
          <p>{p.problem}</p>
          <p>{p.solution}</p>
        </div>
      </div>
      {p.stage && <Art project={p} />}
      {p.slug !== "ai-knowledgeops" && (
        <Trace banking={p.slug === "agentshield"} />
      )}
      <section className="flow">
        <h2>{p.stage ? "Evaluation" : "Delivery"} workflow</h2>
        <div>
          {p.flow.map(([k, v], i) => (
            <div key={k}>
              <b className="mono">0{i + 1}</b>
              <h3>{k}</h3>
              <p>{v}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="diagram">
        <h2>{p.stage ? "AWS staging architecture" : "System architecture"}</h2>
        {p.architecture.map((row, i) => (
          <ol key={i}>
            {row.map((cell, j) => (
              <li key={cell}>
                {j !== 0 && <ArrowRight />}
                {cell}
              </li>
            ))}
          </ol>
        ))}
      </section>
      {p.contribution && (
        <section className="story">
          <h2>My role</h2>
          <p>{p.contribution}</p>
        </section>
      )}
      <section className="story">
        <h2>Design decisions</h2>
        <p>{p.decision}</p>
      </section>
      <section className="story">
        <h2>What I learned</h2>
        <p>{p.lesson}</p>
      </section>
      <section className="story">
        <h2>Technology</h2>
        <Tags items={p.tech} />
      </section>
      <Link href={"/projects/" + next.slug} className="textlink">
        Next project · {next.name}
        <ArrowRight />
      </Link>
    </article>
  );
}
