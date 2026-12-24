import type { Metadata } from "next";
import { MemberPortfolioPage } from "@/features/kabinet/components/member-portfolio-page";
import { absoluteUrl, defaultOgImage } from "@/lib/og";
import {
  getKabinetMemberBySlug,
  getKabinetSummary,
} from "@/server/data/kabinet";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = getKabinetMemberBySlug(slug);

  if (!detail) {
    return {
      title: "Pengurus Kabinet | PPI Bartın",
      description: "Portofolio pengurus aktif Kabinet Suarasa PPI Bartın.",
    };
  }

  const { member, division, period } = detail;
  const title = `${member.name} — ${member.role} | Kabinet PPI Bartın`;
  const description = `${member.role} ${division.name} PPI Bartın (${period}). ${member.bio}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: absoluteUrl(`/kabinet/${member.slug}`),
      type: "profile",
      images: [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [defaultOgImage.url],
    },
  };
}

export default async function PublicKabinetMemberPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = getKabinetMemberBySlug(slug);
  const summary = getKabinetSummary();

  return (
    <MemberPortfolioPage detail={detail} cabinetName={summary.cabinetName} />
  );
}
