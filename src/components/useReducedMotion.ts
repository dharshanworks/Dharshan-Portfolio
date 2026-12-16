"use client";
import { useSyncExternalStore } from "react";

const motionPreference = "(prefers-reduced-motion: reduce)";

function observePreference(update: () => void) {
  const media = matchMedia(motionPreference);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

/** Subscribes to the user's `prefers-reduced-motion` setting on the client. */
export function useReducedMotion() {
  return useSyncExternalStore(
    observePreference,
    () => matchMedia(motionPreference).matches,
    () => true,
  );
}
