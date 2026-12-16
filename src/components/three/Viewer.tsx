"use client";
import dynamic from "next/dynamic";
import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ArrowLeft, ArrowRight, Pause, Play, Box } from "lucide-react";
import Image from "next/image";
import type { ModelKind } from "./model";

const Scene = dynamic(() => import("./Scene"), { ssr: false });
type Kind = "hero" | "agentshield" | "cloudcart";
export type SceneProps = {
  kind: Kind;
  sceneKind: ModelKind;
  view: number;
  paused: boolean;
  mobile: boolean;
  ready: () => void;
  fail: () => void;
};

class Boundary extends Component<
  { children: ReactNode; fail: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.fail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const labels: Record<Kind, string> = {
  hero: "Three interactive infrastructure scenes: artificial intelligence evaluation core, software engineering layers, and cloud infrastructure.",
  agentshield:
    "A shield suspended above connected infrastructure illustrates release governance.",
  cloudcart:
    "An illustrative cluster with container pods, storage and deployment paths.",
};

type HeroSlide = {
  sceneKind: ModelKind;
  still: string;
  domain: string;
  title: string;
  description: string;
};

const heroSlides: HeroSlide[] = [
  {
    sceneKind: "ai",
    still: "/images/ai.webp",
    domain: "Artificial Intelligence",
    title: "Building Intelligent Systems.",
    description:
      "AI agent evaluation prism connecting vector retrieval, model inference, and safety gates.",
  },
  {
    sceneKind: "software",
    still: "/images/software.webp",
    domain: "Software Engineering",
    title: "Crafting Digital Experiences.",
    description:
      "Modular interface layers, REST/WebSocket APIs, and structured relational persistence.",
  },
  {
    sceneKind: "hero",
    still: "/images/hero.webp",
    domain: "Cloud and DevOps",
    title: "Engineering the Cloud.",
    description:
      "Cloud compute unit connecting server racks, container workloads, and storage.",
  },
];

const viewLabels: Record<Kind, [string, string, string]> = {
  hero: [
    "Artificial Intelligence — Building Intelligent Systems",
    "Software Engineering — Crafting Digital Experiences",
    "Cloud and DevOps — Engineering the Cloud",
  ],
  agentshield: ["Gate overview", "Evaluation nodes", "Receipt persistence"],
  cloudcart: ["Cluster overview", "Pod workloads", "Data and registry"],
};

export default function Viewer({ kind = "hero" }: { kind?: Kind }) {
  const ref = useRef<HTMLDivElement>(null);
  const [requested, request] = useState(false);
  const [offer, setOffer] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [active, setActive] = useState(false),
    [loaded, setLoaded] = useState(false),
    [failed, setFailed] = useState(false);
  const [view, setView] = useState(0),
    [paused, setPaused] = useState(false);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  const fail = useCallback(() => {
    setFailed(true);
    setLoaded(false);
  }, []);
  const ready = useCallback(() => setLoaded(true), []);
  const prevView = useCallback(() => setView((v) => (v + 2) % 3), []);
  const nextView = useCallback(() => setView((v) => (v + 1) % 3), []);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false,
      supported: boolean | undefined;
    const narrow = matchMedia("(max-width: 740px)");
    const check = () => {
      const canRender = visible && !document.hidden && !media.matches;
      const defer = narrow.matches && !requested;
      setMobile(narrow.matches);
      setOffer(canRender && defer);
      const show = canRender && !defer;
      if (show && supported === undefined) {
        const context = document.createElement("canvas").getContext("webgl2");
        supported = Boolean(context);
        context?.getExtension("WEBGL_lose_context")?.loseContext();
      }
      setActive(show && !!supported);
      if (!show || !supported) setLoaded(false);
      if (show && !supported) setFailed(true);
    };
    if (!window.WebGL2RenderingContext) return;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      check();
    });
    observer.observe(ref.current!);
    media.addEventListener("change", check);
    narrow.addEventListener("change", check);
    document.addEventListener("visibilitychange", check);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", check);
      narrow.removeEventListener("change", check);
      document.removeEventListener("visibilitychange", check);
    };
  }, [requested]);

  const isHero = kind === "hero";
  const heroSlide = heroSlides[view];
  const sceneKind: ModelKind = isHero ? heroSlide.sceneKind : kind;
  const stillSrc = isHero ? heroSlide.still : `/images/${kind}.webp`;

  return (
    <div
      ref={ref}
      className={"viewer " + kind}
      onKeyDown={(e) => {
        if (!loaded || failed || e.altKey || e.ctrlKey || e.metaKey) return;
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          prevView();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          nextView();
        }
      }}
    >
      <div
        className="model"
        role="img"
        aria-label={isHero ? heroSlide.description : labels[kind]}
        onPointerDown={(e) => {
          if (!loaded || failed) return;
          if (e.pointerType === "touch" || e.button === 0) {
            swipeStart.current = { x: e.clientX, y: e.clientY };
          }
        }}
        onPointerUp={(e) => {
          const start = swipeStart.current;
          swipeStart.current = null;
          if (!start || !loaded || failed) return;
          const dx = e.clientX - start.x;
          const dy = e.clientY - start.y;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            if (dx < 0) nextView();
            else prevView();
          }
        }}
        onPointerCancel={() => {
          swipeStart.current = null;
        }}
      >
        <Image
          alt=""
          src={stillSrc}
          fill
          sizes="(max-width: 740px) 96vw, 58vw"
          preload={kind === "hero"}
          className="still"
          style={{
            objectFit: "contain",
            opacity: loaded && !failed ? 0 : 1,
          }}
        />
        {active && !failed && (
          <Boundary fail={fail}>
            <Scene
              kind={kind}
              sceneKind={sceneKind}
              view={view}
              paused={paused}
              mobile={mobile}
              ready={ready}
              fail={fail}
            />
          </Boundary>
        )}
      </div>
      {isHero && (
        <div className="scene-caption" aria-live="polite">
          <span className="scene-domain">{heroSlide.domain}</span>
          <strong>{heroSlide.title}</strong>
        </div>
      )}
      {offer && !failed && (
        <div className="controls">
          <button type="button" className="enable" onClick={() => request(true)}>
            <Box aria-hidden="true" />
            View in 3D
          </button>
        </div>
      )}
      {requested && failed && (
        <span role="status" className="controls">
          3D unavailable
        </span>
      )}
      {loaded && !failed && (
        <div className="controls" role="group" aria-label="3D views">
          <span
            className="mono"
            aria-live="polite"
            aria-atomic="true"
            title={viewLabels[kind][view]}
          >
            <span className="sr-only">View ({viewLabels[kind][view]}) </span>
            <b key={view}>0{view + 1}</b> <i>/</i> 03
          </span>
          <button
            type="button"
            aria-label="Previous view"
            title="Previous view (Left arrow)"
            onClick={prevView}
          >
            <ArrowLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={paused ? "Play animation" : "Pause animation"}
            title={paused ? "Play animation" : "Pause animation"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          </button>
          <button
            type="button"
            aria-label="Next view"
            title="Next view (Right arrow)"
            onClick={nextView}
          >
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
