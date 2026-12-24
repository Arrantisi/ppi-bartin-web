import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

const AdminElectionList = dynamic(
  () => import("@/features/pemilihan-ketua/admin-election-list"),
  { loading: () => <Skeleton className="h-40 w-full" /> },
);

export default function Page() {
  return <AdminElectionList />;
}
