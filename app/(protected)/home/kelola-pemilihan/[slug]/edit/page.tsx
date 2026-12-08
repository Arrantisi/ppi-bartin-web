import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

const AdminElectionEditForm = dynamic(
  () => import("@/features/pemilihan-ketua/admin-election-edit-form"),
  { loading: () => <Skeleton className="h-40 w-full" /> },
);

export default function Page() {
  return <AdminElectionEditForm />;
}
