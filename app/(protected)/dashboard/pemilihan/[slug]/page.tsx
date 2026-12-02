import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

const AdminElectionDetail = dynamic(
  () => import("@/features/pemilihan-ketua/admin-election-detail"),
  { loading: () => <Skeleton className="h-40 w-full" /> },
);

export default function Page() {
  return <AdminElectionDetail />;
}