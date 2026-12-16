"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export function Effects() {
  const path = usePathname();
  useEffect(() => {
    const query = matchMedia(
      "(pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    const move = (event: PointerEvent) => {
      if (!(event.target instanceof Element) || !query.matches) return;
      const el = event.target.closest<HTMLElement>(".button");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.translate =
        (event.clientX - r.left - r.width / 2) * 0.065 +
        "px " +
        (event.clientY - r.top - r.height / 2) * 0.14 +
        "px";
    };
    const reset = (event: PointerEvent) => {
      if (event.target instanceof Element)
        event.target
          .closest<HTMLElement>(".button")
          ?.style.removeProperty("translate");
    };
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerout", reset);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", reset);
    };
  }, [path]);
  return null;
}
