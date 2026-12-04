"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { twMerge } from "tailwind-merge";

const buttonVariantsBase = cva(
  [
    "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap",
    "rounded-xl border border-border bg-transparent font-medium text-sm outline-none transition-colors",
    // Focus
    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background",
    // Disabled (native button & elemen non-button lewat render prop, mis. <a>)
    "disabled:pointer-events-none disabled:opacity-40",
    "aria-disabled:pointer-events-none aria-disabled:opacity-40",
    // Area sentuh minimal 44px di perangkat touch, di-center
    "pointer-coarse:after:absolute pointer-coarse:after:top-1/2 pointer-coarse:after:left-1/2",
    "pointer-coarse:after:size-full pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11",
    "pointer-coarse:after:-translate-x-1/2 pointer-coarse:after:-translate-y-1/2",
    // Ikon
    "[&_svg]:-mx-0.5 [&_svg]:pointer-events-none [&_svg]:shrink-0",
    "[&_svg:not([class*='opacity-'])]:opacity-80",
    "[&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4",
  ],
  {
    defaultVariants: {
      size: "default",
      variant: "default",
    },
    variants: {
      size: {
        default: "h-9 px-[calc(--spacing(3)-1px)] sm:h-8",
        icon: "size-9 sm:size-8",
        "icon-lg": "size-10 sm:size-9",
        "icon-sm": "size-8 sm:size-7",
        "icon-xl":
          "size-11 sm:size-10 [&_svg:not([class*='size-'])]:size-5 sm:[&_svg:not([class*='size-'])]:size-4.5",
        "icon-xs":
          "size-7 rounded-md sm:size-6 not-in-data-[slot=input-group]:[&_svg:not([class*='size-'])]:size-4 sm:not-in-data-[slot=input-group]:[&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-10 px-[calc(--spacing(3.5)-1px)] sm:h-9",
        sm: "h-8 gap-1.5 px-[calc(--spacing(2.5)-1px)] sm:h-7",
        xl: "h-11 px-[calc(--spacing(4)-1px)] text-lg sm:h-10 sm:text-base [&_svg:not([class*='size-'])]:size-5 sm:[&_svg:not([class*='size-'])]:size-4.5",
        xs: "h-7 gap-1 rounded-md px-[calc(--spacing(2)-1px)] text-sm sm:h-6 sm:text-xs [&_svg:not([class*='size-'])]:size-4 sm:[&_svg:not([class*='size-'])]:size-3.5",
      },
      variant: {
        default:
          "border-primary bg-primary text-primary-foreground hover:bg-primary/90",
        accent:
          "border-accent bg-accent text-accent-foreground hover:bg-accent/90",
        destructive:
          "border-transparent bg-transparent text-danger hover:bg-danger/10",
        "destructive-outline":
          "border-border bg-transparent text-danger hover:bg-danger/10",
        ghost:
          "border-transparent bg-transparent text-text-secondary hover:bg-surface-hover hover:text-text-primary",
        link: "border-transparent bg-transparent text-text-secondary underline-offset-4 hover:text-text-primary hover:underline data-pressed:underline",
        outline:
          "border-border bg-transparent text-text-primary hover:bg-surface-hover",
        secondary:
          "border-transparent bg-surface-hover text-text-primary hover:bg-surface-active",
      },
    },
  },
);

type ButtonVariantProps = VariantProps<typeof buttonVariantsBase>;

/**
 * Selalu ter-merge lewat tailwind-merge, jadi konflik seperti
 * bg-transparent vs bg-accent otomatis terselesaikan.
 *
 * Contoh: <Link href="/" className={buttonVariants({ variant: "accent" })} />
 */
function buttonVariants(props?: Parameters<typeof buttonVariantsBase>[0]) {
  return twMerge(buttonVariantsBase(props));
}

interface ButtonProps
  extends useRender.ComponentProps<"button">, ButtonVariantProps {}

function Button({ className, variant, size, render, ...props }: ButtonProps) {
  const defaultProps = {
    className: buttonVariants({ className, size, variant }),
    "data-slot": "button",
    type: render ? undefined : ("button" as const),
  };

  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(defaultProps, props),
    render,
  });
}

export { Button, buttonVariants };
export type { ButtonProps };
