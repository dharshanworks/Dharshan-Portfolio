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
const Scene = dynamic(() => import("./Scene"), { ssr: false });
type Kind = "hero" | "agentshield" | "cloudcart";
export type SceneProps = {
  kind: Kind;
  view: number;
  paused: boolean;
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
const labels = {
  hero: "A floating cobalt cloud connects server racks, a database and container nodes.",
  agentshield:
    "A shield suspended above connected infrastructure illustrates release governance.",
  cloudcart:
    "An illustrative cluster with container pods, storage and deployment paths.",
};
export default function Viewer({ kind = "hero" }: { kind?: Kind }) {
  const ref = useRef<HTMLDivElement>(null);
  const [requested, request] = useState(false);
  const [offer, setOffer] = useState(false);
  const [active, setActive] = useState(false),
    [loaded, setLoaded] = useState(false),
    [failed, setFailed] = useState(false);
  const [view, setView] = useState(0),
    [paused, setPaused] = useState(false);
  const fail = useCallback(() => {
    setFailed(true);
    setLoaded(false);
  }, []);
  const ready = useCallback(() => setLoaded(true), []);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false,
      supported: boolean | undefined;
    const narrow = matchMedia("(max-width: 740px)");
    const check = () => {
      const canRender = visible && !document.hidden && !media.matches;
      const defer = narrow.matches && !requested;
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
  return (
    <div ref={ref} className={"viewer " + kind}>
      <div className="model" role="img" aria-label={labels[kind]}>
        <Image
          alt=""
          src={"/images/" + kind + ".webp"}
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
              view={view}
              paused={paused}
              ready={ready}
              fail={fail}
            />
          </Boundary>
        )}
      </div>
      {offer && !failed && (
        <div className="controls">
          <button className="enable" onClick={() => request(true)}>
            <Box />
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
        <div className="controls">
          <span className="mono" aria-live="polite">
            0{view + 1} <i>/</i> 03
          </span>
          <button
            aria-label="Previous view"
            onClick={() => setView((view + 2) % 3)}
          >
            <ArrowLeft />
          </button>
          <button
            aria-label={paused ? "Play animation" : "Pause animation"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
          <button
            aria-label="Next view"
            onClick={() => setView((view + 1) % 3)}
          >
            <ArrowRight />
          </button>
        </div>
      )}
    </div>
  );
}
