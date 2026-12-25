"use client";

import { motion, useAnimation } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { type VariantProps } from "class-variance-authority";
import { IconCircleCheck } from "@tabler/icons-react";

const SHORT_TAP_THRESHOLD_MS = 350;
const POINTER_MOVE_CANCEL_PX = 12;

interface HoldButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  holdDuration?: number;
  holdingLabel?: string;
  progressClassName?: string;
  onComplete?: () => void;
  onShortTap?: () => void;
}

export default function HoldButton({
  className,
  variant = "default",
  size = "default",
  type = "button",
  holdDuration = 1000,
  holdingLabel = "Tahan...",
  progressClassName,
  onComplete,
  onShortTap,
  disabled,
  children,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerLeave,
  onPointerCancel,
  onKeyDown,
  onKeyUp,
  onBlur,
  onContextMenu,
  ...props
}: HoldButtonProps) {
  const [isHolding, setIsHolding] = useState(false);
  const controls = useAnimation();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const holdingRef = useRef(false);
  const completedRef = useRef(false);
  const startTimeRef = useRef<number>(0);
  const startPointRef = useRef<{ x: number; y: number } | null>(null);
  const onCompleteRef = useRef(onComplete);
  const onShortTapRef = useRef(onShortTap);

  useEffect(() => {
    onCompleteRef.current = onComplete;
    onShortTapRef.current = onShortTap;
  }, [onComplete, onShortTap]);

  const cancelHold = useCallback(
    (notifyShortTap: boolean) => {
      const wasHolding = holdingRef.current;
      holdingRef.current = false;
      startPointRef.current = null;
      setIsHolding(false);

      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }

      controls.stop();
      controls.start({
        width: "0%",
        transition: { duration: 0.18, ease: "easeOut" },
      });

      if (
        wasHolding &&
        notifyShortTap &&
        !completedRef.current &&
        Date.now() - startTimeRef.current < SHORT_TAP_THRESHOLD_MS
      ) {
        onShortTapRef.current?.();
      }
    },
    [controls],
  );

  const startHold = useCallback(() => {
    if (disabled || holdingRef.current) return;

    holdingRef.current = true;
    completedRef.current = false;
    startTimeRef.current = Date.now();
    setIsHolding(true);

    controls.set({ width: "0%" });
    controls.start({
      width: "100%",
      transition: {
        duration: holdDuration / 1000,
        ease: "linear",
      },
    });

    timerRef.current = setTimeout(() => {
      completedRef.current = true;
      holdingRef.current = false;
      startPointRef.current = null;
      timerRef.current = null;
      setIsHolding(false);

      controls.stop();
      controls.start({
        width: "0%",
        transition: { duration: 0.2, ease: "easeOut" },
      });

      onCompleteRef.current?.();
    }, holdDuration);
  }, [controls, disabled, holdDuration]);

  useEffect(() => {
    if (!disabled) return;
    holdingRef.current = false;
    startPointRef.current = null;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    controls.stop();
    controls.set({ width: "0%" });
  }, [disabled, controls]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerDown?.(e);
    if (e.defaultPrevented || disabled) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;

    startPointRef.current = { x: e.clientX, y: e.clientY };
    startHold();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerMove?.(e);
    if (!holdingRef.current || !startPointRef.current) return;

    const dx = e.clientX - startPointRef.current.x;
    const dy = e.clientY - startPointRef.current.y;
    if (Math.hypot(dx, dy) > POINTER_MOVE_CANCEL_PX) {
      cancelHold(false);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerUp?.(e);
    cancelHold(true);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerLeave?.(e);
    if (holdingRef.current) {
      cancelHold(false);
    }
  };

  const handlePointerCancel = (e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerCancel?.(e);
    if (holdingRef.current) {
      cancelHold(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented || disabled) return;
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (!e.repeat) {
        startHold();
      }
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    onKeyUp?.(e);
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      cancelHold(true);
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLButtonElement>) => {
    onBlur?.(e);
    if (holdingRef.current) {
      cancelHold(false);
    }
  };

  const handleContextMenu = (e: React.MouseEvent<HTMLButtonElement>) => {
    onContextMenu?.(e);
    e.preventDefault();
  };

  const defaultProgressColor =
    variant === "destructive" || variant === "destructive-outline"
      ? "bg-danger/20"
      : variant === "outline" || variant === "ghost" || variant === "secondary"
        ? "bg-current/15"
        : "bg-current/20";

  const activeHolding = isHolding && !disabled;

  return (
    <Button
      type={type}
      variant={variant}
      size={size}
      disabled={disabled}
      aria-busy={disabled || undefined}
      className={cn(
        "relative overflow-hidden select-none touch-manipulation transition-transform duration-150",
        activeHolding && "scale-[0.98]",
        className,
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerCancel}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      onBlur={handleBlur}
      onContextMenu={handleContextMenu}
      {...props}
    >
      {/* Progress Bar Overlay */}
      <motion.div
        aria-hidden="true"
        animate={controls}
        initial={{ width: "0%" }}
        className={cn(
          "pointer-events-none absolute top-0 left-0 h-full",
          progressClassName ?? defaultProgressColor,
        )}
      />

      {/* Content — tumpuk di sel grid yang sama agar lebar tombol tidak berubah saat ditahan */}
      <span className="pointer-events-none relative z-10 grid w-full place-items-center">
        <span
          aria-hidden={activeHolding || undefined}
          className={cn(
            "col-start-1 row-start-1 flex items-center justify-center gap-2 transition-opacity duration-150",
            activeHolding ? "opacity-0" : "opacity-100",
          )}
        >
          {children}
        </span>
        <span
          aria-hidden={!activeHolding || undefined}
          className={cn(
            "col-start-1 row-start-1 flex items-center justify-center gap-2 transition-opacity duration-150",
            activeHolding ? "opacity-100" : "opacity-0",
          )}
        >
          <IconCircleCheck
            aria-hidden
            className="size-4 shrink-0 motion-safe:animate-pulse"
          />
          <span>{holdingLabel}</span>
        </span>
      </span>
    </Button>
  );
}
