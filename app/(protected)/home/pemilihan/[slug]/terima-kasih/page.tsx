import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

const TerimaKasihPage = dynamic(
  () => import("@/features/pemilihan-ketua/terima-kasih-page"),
  { loading: () => <Skeleton className="h-40 w-full" /> },
);

export default function Page() {
  return <TerimaKasihPage />;
}