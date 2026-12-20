"use client";

import {
  createContext,
  useContext,
  useEffect,
  type ReactNode,
  type RefObject,
} from "react";
import {
  useMotionValue,
  useReducedMotion,
  useSpring,
  type MotionValue,
} from "motion/react";

type ParallaxContextValue = {
  px: MotionValue<number>;
  py: MotionValue<number>;
  reduced: boolean;
  targetRef: RefObject<HTMLElement | null>;
};

const ParallaxContext = createContext<ParallaxContextValue | null>(null);

type ParallaxProviderProps = {
  targetRef: RefObject<HTMLElement | null>;
  children: ReactNode;
};

export function ParallaxProvider({
  targetRef,
  children,
}: ParallaxProviderProps) {
  const reduced = Boolean(useReducedMotion());
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 60, damping: 20, mass: 0.6 };
  const px = useSpring(rawX, springConfig);
  const py = useSpring(rawY, springConfig);

  useEffect(() => {
    if (reduced) {
      rawX.set(0);
      rawY.set(0);
      return;
    }

    const el = targetRef.current?.parentElement ?? targetRef.current;
    if (!el) return;

    const handleMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      rawX.set(Math.max(-1, Math.min(1, nx)));
      rawY.set(Math.max(-1, Math.min(1, ny)));
    };

    const handleLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };

    el.addEventListener("pointermove", handleMove, { passive: true });
    el.addEventListener("pointerleave", handleLeave, { passive: true });

    return () => {
      el.removeEventListener("pointermove", handleMove);
      el.removeEventListener("pointerleave", handleLeave);
    };
  }, [rawX, rawY, reduced, targetRef]);

  return (
    <ParallaxContext.Provider value={{ px, py, reduced, targetRef }}>
      {children}
    </ParallaxContext.Provider>
  );
}

export function useParallax() {
  const ctx = useContext(ParallaxContext);
  if (!ctx) {
    throw new Error("useParallax must be used inside ParallaxProvider");
  }
  return ctx;
}
