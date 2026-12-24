import { Footer } from "@/components/sections/footer";
import { Navbar } from "@/components/sections/navbar";

export default function KabinetLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-landing-bg">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
