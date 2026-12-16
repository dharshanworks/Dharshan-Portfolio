import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PageTransition } from "@/components/PageTransition";
import { Tags } from "@/components/Gallery";
import Pipeline from "@/components/Pipeline";
import Trace from "@/components/Trace";
import { additionalProjects, projects } from "@/config/projects";
import { meta } from "@/config/site";

export const metadata = meta(
  "/artificial-intelligence",
  "Artificial Intelligence | Dharshan R",
  "AI application engineering, RAG document pipelines, multi-agent safety evaluation, and deterministic release governance by Dharshan R.",
);

export default function ArtificialIntelligencePage() {
  const agentShield = projects.find((p) => p.slug === "agentshield")!;
  const knowledgeOps = projects.find((p) => p.slug === "ai-knowledgeops")!;
  const callCopilot = additionalProjects.find(
    (p) => p.slug === "ai-call-center-copilot",
  )!;

  return (
    <PageTransition>
      <article className="wrap space inner">
        <PageHero
          eyebrow="Specialization · 01"
          title="Artificial Intelligence"
          accent="Applications."
          lead="Designing reliable AI-powered software, retrieval-augmented generation pipelines, and deterministic safety checks around LLM integrations."
          actions={
            <>
              <Link
                href="/projects/agentshield"
                transitionTypes={["nav-forward"]}
                className="button primary"
              >
                AgentShield Case Study <ArrowRight />
              </Link>
              <Link href="/skills?category=artificial-intelligence" className="button">
                AI Skills
              </Link>
            </>
          }
        />

        <dl className="scope-strip">
          <div>
            <dt className="mono">Engineering focus</dt>
            <dd>
              AI application architecture, agent evaluation harnesses, RAG, and
              LLM API orchestration
            </dd>
          </div>
          <div>
            <dt className="mono">Model providers & tools</dt>
            <dd>Groq, Cerebras, Ollama (LLaMA 3.1 8B), FAISS, OpenAI Whisper</dd>
          </div>
          <div>
            <dt className="mono">Scope distinction</dt>
            <dd>
              Focused on AI application engineering & verification — not model
              training or ML research
            </dd>
          </div>
        </dl>

        <section className="story">
          <div className="label">Flagship AI Safety</div>
          <div>
            <h2>{agentShield.name} — Deterministic Agent Assurance</h2>
            <p>{agentShield.solution}</p>
            <p className="muted">{agentShield.contribution}</p>
            <div className="flex flex-wrap gap-6 mt-6">
              <Link
                href="/projects/agentshield"
                transitionTypes={["nav-forward"]}
                className="textlink"
              >
                Full AgentShield case study <ArrowRight />
              </Link>
              <a href={agentShield.repo} className="textlink">
                Repository <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>

        <Trace variant="agentshield" />

        <section className="story">
          <div className="label">Document Intelligence & RAG</div>
          <div>
            <h2>{knowledgeOps.name}</h2>
            <p>{knowledgeOps.solution}</p>
            <Tags items={["FastAPI", "Kafka", "FAISS", "Groq", "Redis", "PostgreSQL"]} />
            <div className="flex flex-wrap gap-6 mt-6">
              <Link
                href="/projects/ai-knowledgeops"
                transitionTypes={["nav-forward"]}
                className="textlink"
              >
                Full AI KnowledgeOps study <ArrowRight />
              </Link>
              <a href={knowledgeOps.repo} className="textlink">
                Repository <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>

        <div className="art ai-knowledgeops console-showcase" style={{ maxHeight: 360 }}>
          <Pipeline />
          <small className="mono">Interactive RAG retrieval pipeline</small>
        </div>

        <section className="story">
          <div className="label">Conversational AI Experiment</div>
          <div>
            <h2>{callCopilot.name}</h2>
            <p>{callCopilot.summary}</p>
            <ul className="clean-list" style={{ marginTop: 16 }}>
              {callCopilot.highlights.map((h) => (
                <li key={h}>
                  <ShieldCheck style={{ color: "var(--blue)", width: "1em", height: "1em" }} />{" "}
                  {h}
                </li>
              ))}
            </ul>
            <Tags items={callCopilot.tech} />
            {callCopilot.repo && (
              <a href={callCopilot.repo} className="textlink">
                GitHub repository <ArrowUpRight />
              </a>
            )}
          </div>
        </section>
      </article>
    </PageTransition>
  );
}
