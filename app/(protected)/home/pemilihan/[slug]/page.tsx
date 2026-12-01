import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

const PemilihanDetailPage = dynamic(
  () => import("@/features/pemilihan-ketua/pemilihan-detail-page"),
  {
    loading: () => (
      <div className="mx-3 my-2 space-y-4">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-64 w-full" />
      </div>
    ),
  },
);

export default function Page() {
  return <PemilihanDetailPage />;
}