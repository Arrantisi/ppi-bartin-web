import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

const AdminElectionForm = dynamic(
  () => import("@/features/pemilihan-ketua/admin-election-form"),
  { loading: () => <Skeleton className="h-40 w-full" /> },
);

export default function Page() {
  return <AdminElectionForm />;
}