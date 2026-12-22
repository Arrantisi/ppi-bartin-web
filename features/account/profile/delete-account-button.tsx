"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { authClient } from "@/lib/auth/client";
import { deleteAccount } from "@/server/actions/profile";
import { IconAlertTriangle, IconTrash } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export const DeleteAccountButton = () => {
  const [loading, setLoading] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    setLoading(true);

    try {
      const result = await deleteAccount();

      if (result.success) {
        toast.success(result.message);
        setConfirmOpen(false);
        await authClient.signOut({
          fetchOptions: {
            onSuccess: () => router.push("/login"),
          },
        });
        return;
      }

      toast.error(result.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button
        variant="destructive"
        onClick={() => setConfirmOpen(true)}
        disabled={loading}
        className="h-10 w-full rounded-full border-transparent bg-danger text-bg hover:bg-danger/90 sm:h-10"
      >
        {loading ? (
          <Spinner className="size-4" />
        ) : (
          <IconTrash className="size-4" aria-hidden />
        )}
        Hapus Akun
      </Button>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="mb-1 flex size-11 items-center justify-center rounded-2xl border border-danger/30 bg-danger/10 text-danger">
              <IconAlertTriangle className="size-5" aria-hidden />
            </div>
            <AlertDialogTitle>Hapus akun permanen?</AlertDialogTitle>
            <AlertDialogDescription>
              Akun kamu akan dihapus secara permanen. Data yang hilang tidak
              dapat dipulihkan dan kamu akan langsung keluar dari portal.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={loading}>Batal</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={loading}
              onClick={() => void handleDelete()}
              className="border-danger bg-danger text-white hover:bg-danger/90"
            >
              {loading ? "Menghapus..." : "Ya, hapus akun"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};