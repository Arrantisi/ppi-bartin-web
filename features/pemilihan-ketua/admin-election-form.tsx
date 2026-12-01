"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { useForm } from "@tanstack/react-form";

import { createElection } from "@/server/actions/pemilihan-ketua";
import { createElectionSchema } from "@/schemas/pemilihan-ketua";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const AdminElectionForm = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm({
    defaultValues: {
      title: "",
      slug: "",
      description: "",
      period: "",
      type: "KETUA" as "KETUA" | "PASANGAN",
      openAt: "",
      closeAt: "",
      voterScope: "MEMBERS" as "MEMBERS" | "PENGURUS" | "CUSTOM",
      winnerRule: "PLURALITY" as "PLURALITY" | "ABSOLUTE_MAJORITY",
      quorumPercent: "",
      resultVisibility: "AFTER_CLOSE" as "AFTER_CLOSE" | "ADMIN_ONLY" | "LIVE",
    },
    validators: { onSubmit: createElectionSchema as any },
    onSubmit: async ({ value }: any) => {
      setIsLoading(true);
      const payload: any = {
        title: value.title,
        slug: value.slug || value.title.toLowerCase().replace(/\s+/g, "-"),
        description: value.description || undefined,
        period: value.period || undefined,
        type: value.type,
        openAt: value.openAt ? new Date(value.openAt) : null,
        closeAt: value.closeAt ? new Date(value.closeAt) : null,
        voterScope: value.voterScope,
        winnerRule: value.winnerRule,
        quorumPercent: value.quorumPercent ? Number(value.quorumPercent) : null,
        resultVisibility: value.resultVisibility,
      };
      const res: any = await createElection(payload);
      setIsLoading(false);
      if (res?.success) {
        toast.success("Pemilihan dibuat");
        router.push(`/dashboard/pemilihan/${res.data.id}`);
      } else {
        toast.error(res?.error ?? "Gagal");
      }
    },
  });

  return (
    <form
      className="space-y-4 max-w-2xl"
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <div className="space-y-2">
        <Label>Judul</Label>
        <form.Field name="title">
          {(field: any) => (
            <Input
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
            />
          )}
        </form.Field>
      </div>

      <div className="space-y-2">
        <Label>Slug</Label>
        <form.Field name="slug">
          {(field: any) => (
            <Input
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
              placeholder="otomatis dari judul"
            />
          )}
        </form.Field>
      </div>

      <div className="space-y-2">
        <Label>Deskripsi</Label>
        <form.Field name="description">
          {(field: any) => (
            <Textarea
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
            />
          )}
        </form.Field>
      </div>

      <div className="space-y-2">
        <Label>Periode (masa jabatan)</Label>
        <form.Field name="period">
          {(field: any) => (
            <Input
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
              placeholder="2026/2027"
            />
          )}
        </form.Field>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Tipe</Label>
          <form.Field name="type">
            {(field: any) => (
              <Select value={field.state.value} onValueChange={field.handleChange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="KETUA">Ketua</SelectItem>
                  <SelectItem value="PASANGAN">Pasangan</SelectItem>
                </SelectContent>
              </Select>
            )}
          </form.Field>
        </div>
        <div className="space-y-2">
          <Label>Aturan menang</Label>
          <form.Field name="winnerRule">
            {(field: any) => (
              <Select value={field.state.value} onValueChange={field.handleChange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PLURALITY">Plurality</SelectItem>
                  <SelectItem value="ABSOLUTE_MAJORITY">Mayoritas absolut</SelectItem>
                </SelectContent>
              </Select>
            )}
          </form.Field>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Buka (datetime)</Label>
          <form.Field name="openAt">
            {(field: any) => (
              <Input
                type="datetime-local"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                onBlur={field.handleBlur}
              />
            )}
          </form.Field>
        </div>
        <div className="space-y-2">
          <Label>Tutup (datetime)</Label>
          <form.Field name="closeAt">
            {(field: any) => (
              <Input
                type="datetime-local"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                onBlur={field.handleBlur}
              />
            )}
          </form.Field>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Cakupan pemilih</Label>
          <form.Field name="voterScope">
            {(field: any) => (
              <Select value={field.state.value} onValueChange={field.handleChange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="MEMBERS">Semua member</SelectItem>
                  <SelectItem value="PENGURUS">Pengurus</SelectItem>
                  <SelectItem value="CUSTOM">Daftar kustom</SelectItem>
                </SelectContent>
              </Select>
            )}
          </form.Field>
        </div>
        <div className="space-y-2">
          <Label>Visibilitas hasil</Label>
          <form.Field name="resultVisibility">
            {(field: any) => (
              <Select value={field.state.value} onValueChange={field.handleChange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="AFTER_CLOSE">Setelah ditutup</SelectItem>
                  <SelectItem value="ADMIN_ONLY">Hanya admin</SelectItem>
                  <SelectItem value="LIVE">Live</SelectItem>
                </SelectContent>
              </Select>
            )}
          </form.Field>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Quorum % (opsional)</Label>
        <form.Field name="quorumPercent">
          {(field: any) => (
            <Input
              type="number"
              min={0}
              max={100}
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
            />
          )}
        </form.Field>
      </div>

      <Button type="submit" disabled={isLoading}>
        {isLoading ? "Menyimpan..." : "Buat Pemilihan"}
      </Button>
    </form>
  );
};

export default AdminElectionForm;