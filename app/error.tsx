"use client";

import { useEffect } from "react";
import { ErrorContent } from "@/components/shared/error-content";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[app/error]", error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col bg-bg">
      <div className="mx-auto flex w-full max-w-5xl flex-1 border-x border-border">
        <ErrorContent digest={error.digest} onReset={reset} />
      </div>
    </main>
  );
}
