import type { Metadata } from "next";
import { Footer } from "@/components/sections/footer";
import { Navbar } from "@/components/sections/navbar";
import { NotFoundContent } from "@/components/shared/not-found-content";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan — Portal PPI Bartin",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <Navbar />
      <div className="mx-auto flex w-full max-w-5xl flex-1 border-x border-border">
        <NotFoundContent />
      </div>
      <Footer />
    </div>
  );
}
