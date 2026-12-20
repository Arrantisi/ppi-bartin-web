"use client";

import { IconSearch, IconX } from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

export function ContentSearch({
  value,
  onChange,
  placeholder,
  label,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
}) {
  return (
    <InputGroup className="h-10.5 min-w-0 flex-1 rounded-full border-2 border-landing-border bg-landing-surface/80 px-1.5 transition-colors has-[[data-slot=input-group-control]:focus-visible]:border-landing-burgundy has-[[data-slot=input-group-control]:focus-visible]:ring-2 has-[[data-slot=input-group-control]:focus-visible]:ring-landing-lamp-glow/30">
      <InputGroupAddon>
        <IconSearch
          aria-hidden
          className="size-4.5 text-landing-cream-muted"
        />
      </InputGroupAddon>
      <InputGroupInput
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={label}
        className="bg-transparent text-sm text-landing-fg placeholder:text-landing-cream-muted/70 [&::-webkit-search-cancel-button]:hidden"
      />
      {value.length > 0 && (
        <InputGroupAddon align="inline-end" className="pr-1.5">
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Hapus pencarian"
            className="cursor-pointer rounded-full p-1 text-landing-cream-muted transition-colors hover:bg-landing-bg/70 hover:text-landing-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
          >
            <IconX aria-hidden className="size-4" />
          </button>
        </InputGroupAddon>
      )}
    </InputGroup>
  );
}

export function ContentSearchEmpty({
  query,
  label,
  onReset,
}: {
  query: string;
  label: string;
  onReset: () => void;
}) {
  const reduced = Boolean(useReducedMotion());

  return (
    <div className="col-span-full flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-landing-border bg-landing-surface/75 px-5 py-10 text-center">
      <svg
        width="124"
        height="88"
        viewBox="0 0 124 88"
        fill="none"
        aria-hidden="true"
        className="h-20 w-auto select-none"
      >
        {/* Lembar kartu pencarian di belakang */}
        <rect
          x="26"
          y="16"
          width="66"
          height="52"
          rx="10"
          fill="var(--landing-cream)"
          stroke="var(--landing-ink)"
          strokeWidth="2.3"
        />
        <rect
          x="36"
          y="27"
          width="28"
          height="5.5"
          rx="2.75"
          fill="var(--landing-burgundy)"
        />
        <rect
          x="36"
          y="39"
          width="44"
          height="5"
          rx="2.5"
          fill="var(--landing-ink)"
          fillOpacity="0.45"
        />
        <rect
          x="36"
          y="49"
          width="32"
          height="4.5"
          rx="2.25"
          fill="var(--landing-wood)"
          fillOpacity="0.4"
        />

        {/* Kaca pembesar bergeser pelan */}
        <motion.g
          animate={
            reduced ? undefined : { x: [-6, 6, -6], y: [2, -3, 2] }
          }
          transition={
            reduced
              ? undefined
              : { duration: 3, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <line
            x1="86"
            y1="57"
            x2="102"
            y2="73"
            stroke="var(--landing-burgundy)"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <line
            x1="86"
            y1="57"
            x2="102"
            y2="73"
            stroke="var(--landing-ink)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle
            cx="73"
            cy="44"
            r="17"
            fill="var(--landing-lamp-bright)"
            fillOpacity="0.28"
            stroke="var(--landing-ink)"
            strokeWidth="2.5"
          />
          <text
            x="73"
            y="49"
            textAnchor="middle"
            fill="var(--landing-burgundy)"
            fontSize="13"
            fontWeight="800"
            fontFamily="var(--font-mono)"
          >
            ?
          </text>
        </motion.g>
      </svg>

      <p className="text-sm text-landing-cream-muted">
        Tidak ada {label} yang cocok dengan{" "}
        <strong className="font-semibold text-landing-fg">
          &ldquo;{query}&rdquo;
        </strong>
        .
      </p>

      <Button
        variant="outline"
        size="sm"
        onClick={onReset}
        className="h-8.5 rounded-full border-landing-border bg-landing-bg/75 px-4 text-xs font-medium text-landing-fg hover:border-landing-fg/25 hover:bg-landing-bg"
      >
        Hapus pencarian
      </Button>
    </div>
  );
}
