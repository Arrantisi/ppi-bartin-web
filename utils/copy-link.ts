import { toast } from "sonner";

/**
 * Detail berita/acara punya dua URL: publik (`/berita/...`, `/acara/...`) dan
 * portal (`/home/berita/...`, `/home/acara/...`). Link yang dibagikan harus
 * selalu memakai URL publik agar bisa dibuka orang yang belum login.
 *
 * Form (`create`/`update`) sengaja tidak dinormalisasi karena memang protected.
 */
export const toPublicContentPath = (pathname: string): string => {
  const match = pathname.match(/^\/home\/(berita|acara)(?:\/([^/?#]+))?\/?$/);
  if (!match) return pathname;

  const [, section, segment] = match;
  if (segment === "create" || segment === "update") return pathname;

  return segment ? `/${section}/${segment}` : `/${section}`;
};

const getShareUrl = (path?: string) => {
  const pathname = path ?? window.location.pathname;
  return new URL(toPublicContentPath(pathname), window.location.origin).toString();
};

export const handleShare = (title?: string, text?: string, path?: string) => {
  const url = getShareUrl(path);
  const shareData: ShareData = { title: title || "", text: text || "", url };

  if (navigator.share) {
    navigator.share(shareData).catch(() => {});
  } else {
    navigator.clipboard
      .writeText(url)
      .then(() => {
        toast.success("Link berhasil disalin ke clipboard!");
      })
      .catch((err) => {
        console.error("Gagal menyalin link: ", err);
      });
  }
};

export const handleCopyLink = (path?: string) => {
  const currentUrl = getShareUrl(path);

  navigator.clipboard
    .writeText(currentUrl)
    .then(() => {
      toast.success("Link berhasil disalin ke clipboard!");
    })
    .catch((err) => {
      console.error("Gagal menyalin link: ", err);
    });
};
