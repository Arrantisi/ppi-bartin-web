"use client";

import { useState } from "react";
import { IconDownload, IconLoader2 } from "@tabler/icons-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { TKabinetMemberDetail } from "@/types/kabinet";

type MemberPortfolioPdfButtonProps = {
  detail: TKabinetMemberDetail;
  cabinetName?: string;
};

export function MemberPortfolioPdfButton({
  detail,
  cabinetName,
}: MemberPortfolioPdfButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = async () => {
    if (isGenerating) return;
    setIsGenerating(true);

    try {
      const { downloadMemberPortfolioPdf } = await import("@/utils/kabinet-pdf");
      const filename = await downloadMemberPortfolioPdf(detail, cabinetName);
      toast.success("Portofolio PDF berhasil diunduh", {
        description: filename,
      });
    } catch {
      toast.error("Gagal membuat PDF portofolio", {
        description: "Silakan coba lagi beberapa saat.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Button
      type="button"
      onClick={handleDownload}
      disabled={isGenerating}
      aria-busy={isGenerating}
      className="group h-10 rounded-full border-landing-burgundy bg-landing-burgundy pr-1.5 pl-4 text-xs font-medium text-landing-cream hover:bg-landing-burgundy-hover focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg sm:h-10 sm:text-sm"
    >
      <span>{isGenerating ? "Menyiapkan PDF..." : "Unduh PDF"}</span>
      <span className="ml-1.5 flex size-7 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
        {isGenerating ? (
          <IconLoader2 aria-hidden className="size-3.5 animate-spin" />
        ) : (
          <IconDownload
            aria-hidden
            className="size-3.5 transition-transform group-hover:translate-y-0.5"
          />
        )}
      </span>
    </Button>
  );
}
