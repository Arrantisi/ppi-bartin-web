import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

const AdminElectionVoters = dynamic(
  () => import("@/features/pemilihan-ketua/admin-election-voters"),
  { loading: () => <Skeleton className="h-40 w-full" /> },
);

export default function Page() {
  return <AdminElectionVoters />;
}