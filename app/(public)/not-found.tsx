import type { Metadata } from "next";
import { NotFoundContent } from "@/components/shared/not-found-content";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
  robots: { index: false, follow: false },
};

export default function PublicNotFound() {
  return (
    <div className="flex min-h-[calc(100svh-3.5rem)] w-full flex-col">
      <NotFoundContent />
    </div>
  );
}
