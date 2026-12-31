"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => undefined;

/** True setelah hydration di client; false saat SSR dan render pertama. */
export function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
