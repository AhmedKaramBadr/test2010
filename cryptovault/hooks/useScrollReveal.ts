"use client";
import { useEffect, useRef } from "react";
import { useInView, useAnimation, AnimationControls } from "framer-motion";

export function useScrollReveal(threshold = 0.1): {
  ref: React.RefObject<HTMLDivElement>;
  controls: AnimationControls;
} {
  const ref = useRef<HTMLDivElement>(null!);
  const isInView = useInView(ref, { once: true, amount: threshold });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return { ref, controls };
}
