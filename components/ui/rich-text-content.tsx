import { useMemo } from "react";

import { cn } from "@/lib/utils";
import { sanitizeRichText } from "@/utils/sanitize-rich-text";

type RichTextContentProps = {
  /** HTML dari RichTextEditor (toolbar "basic") atau teks biasa (data lama). */
  html: string | null | undefined;
  className?: string;
};

/**
 * Render konten rich text "basic" (paragraf, bold, italic, list) dengan aman.
 * HTML selalu disanitasi ulang sebelum di-render.
 */
export function RichTextContent({ html, className }: RichTextContentProps) {
  const safeHtml = useMemo(() => sanitizeRichText(html), [html]);

  if (!safeHtml) return null;

  return (
    <div
      className={cn(
        "text-sm leading-relaxed text-text-secondary wrap-anywhere",
        "[&_p+p]:mt-2 [&_strong]:font-semibold [&_strong]:text-text-primary [&_em]:italic",
        "[&_ol]:list-decimal [&_ul]:list-disc [&_ol]:pl-5 [&_ul]:pl-5 [&_li]:my-1",
        "[&_ol]:my-2 [&_ul]:my-2 [&_li>p]:m-0",
        className,
      )}
      dangerouslySetInnerHTML={{ __html: safeHtml }}
    />
  );
}
