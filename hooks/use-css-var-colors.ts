"use client";

import { useState } from "react";

export type LandingColors = {
  bg: string;
  surface: string;
  cream: string;
  burgundy: string;
  burgundyHover: string;
  burgundyDeep: string;
  wood: string;
  leaf: string;
  leafLight: string;
  lampGlow: string;
};

const CSS_VAR_MAP: Record<keyof LandingColors, string> = {
  bg: "--landing-bg",
  surface: "--landing-surface",
  cream: "--landing-cream",
  burgundy: "--landing-burgundy",
  burgundyHover: "--landing-burgundy-hover",
  burgundyDeep: "--landing-burgundy-deep",
  wood: "--landing-wood",
  leaf: "--landing-leaf",
  leafLight: "--landing-leaf-light",
  lampGlow: "--landing-lamp-glow",
};

function readCssVarColors(): LandingColors {
  const styles =
    typeof window !== "undefined"
      ? getComputedStyle(document.documentElement)
      : null;

  const read = (key: keyof LandingColors) =>
    styles?.getPropertyValue(CSS_VAR_MAP[key]).trim() ?? "";

  return {
    bg: read("bg"),
    surface: read("surface"),
    cream: read("cream"),
    burgundy: read("burgundy"),
    burgundyHover: read("burgundyHover"),
    burgundyDeep: read("burgundyDeep"),
    wood: read("wood"),
    leaf: read("leaf"),
    leafLight: read("leafLight"),
    lampGlow: read("lampGlow"),
  };
}

export function useCssVarColors(): LandingColors {
  const [colors] = useState<LandingColors>(() => readCssVarColors());
  return colors;
}
