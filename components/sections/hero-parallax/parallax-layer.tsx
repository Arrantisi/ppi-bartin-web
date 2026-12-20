"use client";

import type { ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useParallax } from "./parallax-context";

type ParallaxLayerProps = {
  depth: number;
  className?: string;
  children: ReactNode;
  delay?: number;
  from?: "bottom" | "top" | "fade";
};

export function ParallaxLayer({
  depth,
  className,
  children,
  delay = 0,
  from = "bottom",
}: ParallaxLayerProps) {
  const { px, py, reduced, targetRef } = useParallax();

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  });

  const x = useTransform(px, (v) => v * depth);
  const y = useTransform(
    [py, scrollYProgress],
    ([pointerY, scrollProgress]: number[]) =>
      pointerY * depth * 0.5 + scrollProgress * depth * 3,
  );

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const initialY = from === "bottom" ? 40 : from === "top" ? -60 : 0;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: initialY }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 1.1,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.div style={{ x, y }} className="h-full w-full will-change-transform">
        {children}
      </motion.div>
    </motion.div>
  );
}
