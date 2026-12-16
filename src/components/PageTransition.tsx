import { ViewTransition, type ReactNode } from "react";

const routeTransition = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  default: "none",
} as const;

/** Wraps route views with directional App Router view transitions. */
export function PageTransition({
  children,
  name,
}: {
  children: ReactNode;
  name?: string;
}) {
  return (
    <ViewTransition
      name={name}
      enter={routeTransition}
      exit={routeTransition}
      default="none"
    >
      <div>{children}</div>
    </ViewTransition>
  );
}
