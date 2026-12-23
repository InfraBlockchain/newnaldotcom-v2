import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
const subscribe = (cb: () => void) => {
  const m = matchMedia(QUERY);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

// Reduced motion, safe to branch markup on. motion's useReducedMotion is
// already true during hydration, so the first client render differed from the
// server HTML and React kept the server's hidden (opacity 0) styles. This one
// matches the server first, then switches.
export function useReduce() {
  return useSyncExternalStore(subscribe, () => matchMedia(QUERY).matches, () => false);
}
