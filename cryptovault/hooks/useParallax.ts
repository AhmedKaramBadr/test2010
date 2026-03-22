"use client";
import { useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef, RefObject } from "react";

interface UseParallaxOptions {
  speed?: number;
  inputRange?: [number, number];
}

export function useParallax(options: UseParallaxOptions = {}): {
  ref: RefObject<HTMLDivElement>;
  y: MotionValue<number>;
} {
  const { speed = 0.15, inputRange = [0, 600] } = options;
  const ref = useRef<HTMLDivElement>(null!);
  const { scrollY } = useScroll();
  const outputMax = inputRange[1] * speed;
  const y = useTransform(scrollY, inputRange, [0, outputMax]);
  return { ref, y };
}
