import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

const AdminElectionQrPage = dynamic(
  () => import("@/features/pemilihan-ketua/admin-election-qr"),
  { loading: () => <Skeleton className="h-96 w-full" /> },
);

export default function Page() {
  return <AdminElectionQrPage />;
}
