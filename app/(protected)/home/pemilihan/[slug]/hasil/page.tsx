import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

const HasilPage = dynamic(
  () => import("@/features/pemilihan-ketua/hasil-page"),
  { loading: () => <Skeleton className="h-40 w-full" /> },
);

export default function Page() {
  return <HasilPage />;
}