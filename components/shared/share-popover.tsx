"use client";

import { IconCopy, IconShare } from "@tabler/icons-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { handleShare, handleCopyLink } from "@/utils/copy-link";

export const SharePopover = ({
  title,
  sharePath,
  triggerClassName,
  contentClassName,
  itemClassName,
}: {
  title?: string;
  /** URL publik kanonik (tanpa prefix `/home`) yang akan dibagikan. */
  sharePath?: string;
  /** Override gaya tombol pemicu (mis. palet landing). */
  triggerClassName?: string;
  /** Override gaya panel popover (mis. palet landing). */
  contentClassName?: string;
  /** Override gaya item Bagikan/Salin Link (mis. palet landing). */
  itemClassName?: string;
}) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="icon-xl"
          className={cn("rounded-full", triggerClassName)}
        >
          <IconShare />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className={cn("w-44 p-1.5", contentClassName)}
      >
        <div className="flex flex-col gap-0.5">
          <Button
            variant="ghost"
            className={cn("h-9 w-full justify-start gap-2", itemClassName)}
            onClick={() => handleShare(title, undefined, sharePath)}
          >
            <IconShare size={18} /> Bagikan
          </Button>
          <Button
            variant="ghost"
            className={cn("h-9 w-full justify-start gap-2", itemClassName)}
            onClick={() => handleCopyLink(sharePath)}
          >
            <IconCopy size={18} /> Salin Link
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};
