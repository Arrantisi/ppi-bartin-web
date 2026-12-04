import type { Metadata } from "next";
import { NotFoundContent } from "@/components/shared/not-found-content";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan — Portal PPI Bartin",
  robots: { index: false, follow: false },
};

export default function PublicNotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-5xl border-x border-border">
      <NotFoundContent />
    </div>
  );
}
