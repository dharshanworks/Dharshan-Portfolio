"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export function Effects() {
  const path = usePathname();
  useEffect(() => {
    const query = matchMedia(
      "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    let target: HTMLElement | null = null;
    let glow: HTMLElement | null = null;
    let frame = 0;
    let x = 0,
      y = 0;
    const clearButton = () => {
      target?.style.removeProperty("translate");
      target = null;
    };
    const clearGlow = () => {
      glow?.style.removeProperty("--mx");
      glow?.style.removeProperty("--my");
      glow = null;
    };
    const clear = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      clearButton();
      clearGlow();
    };
    const paint = () => {
      frame = 0;
      if (target) {
        const r = target.getBoundingClientRect();
        target.style.translate =
          (x - r.left - r.width / 2) * 0.065 +
          "px " +
          (y - r.top - r.height / 2) * 0.14 +
          "px";
      }
      if (glow) {
        const r = glow.getBoundingClientRect();
        glow.style.setProperty("--mx", x - r.left + "px");
        glow.style.setProperty("--my", y - r.top + "px");
      }
    };
    const move = (event: PointerEvent) => {
      if (
        !(event.target instanceof Element) ||
        !query.matches ||
        event.pointerType === "touch"
      )
        return;
      const el = event.target.closest<HTMLElement>(".button");
      const card = event.target.closest<HTMLElement>(".award, .art");
      if (target !== el) clearButton();
      if (glow !== card) clearGlow();
      if (!el && !card) return;
      target = el;
      glow = card;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const reset = (event: PointerEvent) => {
      if (
        target &&
        !(
          event.relatedTarget instanceof Node &&
          target.contains(event.relatedTarget)
        )
      )
        clearButton();
      if (
        glow &&
        !(
          event.relatedTarget instanceof Node &&
          glow.contains(event.relatedTarget)
        )
      )
        clearGlow();
    };
    query.addEventListener("change", clear);
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerout", reset);
    return () => {
      clear();
      query.removeEventListener("change", clear);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", reset);
    };
  }, [path]);
  return null;
}
