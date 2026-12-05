import type { gsap as GsapInstance } from "gsap";

type MotionModules = {
  gsap: typeof GsapInstance;
};

let modulesPromise: Promise<MotionModules> | null = null;

/** GSAP e ScrollTrigger só entram no pacote de quem realmente anima. */
export function loadMotionModules(): Promise<MotionModules> {
  modulesPromise ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
    ([{ gsap }, { ScrollTrigger }]) => {
      gsap.registerPlugin(ScrollTrigger);
      return { gsap };
    }
  );
  return modulesPromise;
}
