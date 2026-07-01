import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Pins scroll progress (0-1) across the given spacer element into a ref.
 * Using a ref instead of state means the R3F render loop can read the
 * latest value every frame without triggering React re-renders.
 */
export function useHeroProgress(spacerRef) {
  const progressRef = useRef(0);

  useEffect(() => {
    if (!spacerRef.current) return;

    const st = ScrollTrigger.create({
      trigger: spacerRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        progressRef.current = self.progress;
      },
    });

    return () => st.kill();
  }, [spacerRef]);

  return progressRef;
}
