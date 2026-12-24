import type { TKabinetMemberDetail, TKabinetSocialPlatform } from "@/types/kabinet";
import {
  formatPortfolioFilename,
  getMemberInitials,
  isSafeHttpsUrl,
  normalizePdfText,
} from "@/utils/kabinet";

const PAGE_WIDTH = 210;
const PAGE_HEIGHT = 297;
const MARGIN_X = 18;
const MARGIN_TOP = 18;
const MARGIN_BOTTOM = 18;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;

// Palet cetak editorial A4 (merah maroon Suarasa, tinta hangat, abu netral)
const COLOR_BURGUNDY = [129, 24, 20] as const;
const COLOR_INK = [28, 24, 21] as const;
const COLOR_MUTED = [95, 87, 79] as const;
const COLOR_RULE = [220, 213, 199] as const;
const COLOR_SURFACE = [248, 244, 234] as const;
const COLOR_CREAM = [243, 233, 198] as const;

const PLATFORM_LABELS: Record<TKabinetSocialPlatform, string> = {
  instagram: "Instagram",
  linkedin: "LinkedIn",
  github: "GitHub",
  website: "Website",
};

export async function downloadMemberPortfolioPdf(
  detail: TKabinetMemberDetail,
  cabinetName = "Kabinet PPI Bartın",
): Promise<string> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  const { member, division, period } = detail;
  const filename = formatPortfolioFilename(member.name);
  const safeName = normalizePdfText(member.name);
  const safeRole = normalizePdfText(member.role);
  const safeDivision = normalizePdfText(division.name);
  const safeCabinet = normalizePdfText(cabinetName);
  const safePeriod = normalizePdfText(period);
  const safeStudyLevel = normalizePdfText(member.studyLevel);
  const safeMajor = normalizePdfText(member.major);
  const safeOrigin = member.origin ? normalizePdfText(member.origin) : "";
  const safeBatch = member.batch ? normalizePdfText(member.batch) : "";

  doc.setProperties({
    title: `Portofolio ${safeName} - PPI Bartin`,
    subject: `${safeRole} · ${safeDivision} (${safePeriod})`,
    author: safeName,
    creator: "PPI Bartin Web",
  });

  let cursorY = MARGIN_TOP;

  const ensureSpace = (neededMm: number) => {
    if (cursorY + neededMm <= PAGE_HEIGHT - MARGIN_BOTTOM) return;
    doc.addPage();
    // Pita tipis di bagian atas halaman lanjutan
    doc.setFillColor(...COLOR_BURGUNDY);
    doc.rect(0, 0, PAGE_WIDTH, 2, "F");
    cursorY = MARGIN_TOP;
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(14);
    cursorY += 4;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(...COLOR_BURGUNDY);
    doc.text(normalizePdfText(title).toUpperCase(), MARGIN_X, cursorY);

    cursorY += 2.2;
    doc.setDrawColor(...COLOR_RULE);
    doc.setLineWidth(0.35);
    doc.line(MARGIN_X, cursorY, PAGE_WIDTH - MARGIN_X, cursorY);
    cursorY += 5.5;
  };

  // === Pita aksen atas halaman pertama ===
  doc.setFillColor(...COLOR_BURGUNDY);
  doc.rect(0, 0, PAGE_WIDTH, 3.5, "F");

  // === Header Identitas ===
  const badgeRadius = 11;
  const badgeCenterX = PAGE_WIDTH - MARGIN_X - badgeRadius;
  const badgeCenterY = cursorY + badgeRadius - 1;

  doc.setFillColor(...COLOR_BURGUNDY);
  doc.circle(badgeCenterX, badgeCenterY, badgeRadius, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(...COLOR_CREAM);
  doc.text(getMemberInitials(member.name), badgeCenterX, badgeCenterY + 1.5, {
    align: "center",
  });

  const headerTextWidth = CONTENT_WIDTH - badgeRadius * 2 - 8;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...COLOR_BURGUNDY);
  doc.text(
    normalizePdfText(`PORTOFOLIO PENGURUS · ${safeCabinet} (${safePeriod})`).toUpperCase(),
    MARGIN_X,
    cursorY,
  );
  cursorY += 7;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(...COLOR_INK);
  const nameLines = doc.splitTextToSize(safeName, headerTextWidth) as string[];
  doc.text(nameLines, MARGIN_X, cursorY);
  cursorY += nameLines.length * 7.5;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(...COLOR_BURGUNDY);
  const roleLines = doc.splitTextToSize(
    `${safeRole} — ${safeDivision}`,
    headerTextWidth,
  ) as string[];
  doc.text(roleLines, MARGIN_X, cursorY);
  cursorY += roleLines.length * 5.2;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(...COLOR_MUTED);
  const metaParts = [
    `${safeStudyLevel} · ${safeMajor}`,
    safeOrigin ? `Asal ${safeOrigin}` : "",
    safeBatch,
    "Bartin Universitesi, Turkiye",
  ].filter(Boolean);
  const metaLines = doc.splitTextToSize(
    metaParts.join(" · "),
    headerTextWidth,
  ) as string[];
  doc.text(metaLines, MARGIN_X, cursorY);
  cursorY = Math.max(cursorY + metaLines.length * 4.5, badgeCenterY + badgeRadius + 4);

  // Garis pemisah header
  doc.setDrawColor(...COLOR_BURGUNDY);
  doc.setLineWidth(0.5);
  doc.line(MARGIN_X, cursorY, PAGE_WIDTH - MARGIN_X, cursorY);
  cursorY += 4;

  // === 1. Ringkasan Profil ===
  if (member.bio.trim()) {
    drawSectionHeading("Ringkasan Profil");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(...COLOR_INK);
    const bioLines = doc.splitTextToSize(
      normalizePdfText(member.bio),
      CONTENT_WIDTH,
    ) as string[];
    for (const line of bioLines) {
      ensureSpace(5.5);
      doc.text(line, MARGIN_X, cursorY);
      cursorY += 5;
    }
    cursorY += 2;
  }

  // === 2. Jenjang Pendidikan ===
  if (member.education.length > 0) {
    drawSectionHeading("Jenjang Pendidikan");

    for (const edu of member.education) {
      const level = normalizePdfText(edu.level);
      const institution = normalizePdfText(edu.institution);
      const eduPeriod = normalizePdfText(edu.period);
      const detailText = edu.detail ? normalizePdfText(edu.detail) : "";

      const instLines = doc.splitTextToSize(institution, CONTENT_WIDTH - 48) as string[];
      const blockHeight = instLines.length * 4.8 + (detailText ? 4.5 : 0) + 4;
      ensureSpace(blockHeight);

      // Titik penanda timeline
      doc.setFillColor(...COLOR_BURGUNDY);
      doc.circle(MARGIN_X + 1.8, cursorY - 1.2, 1.2, "F");

      // Label jenjang
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(...COLOR_BURGUNDY);
      doc.text(level.toUpperCase(), MARGIN_X + 6, cursorY);

      // Institusi
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(...COLOR_INK);
      doc.text(instLines, MARGIN_X + 30, cursorY);

      // Periode rata kanan
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(...COLOR_MUTED);
      doc.text(eduPeriod, PAGE_WIDTH - MARGIN_X, cursorY, { align: "right" });

      cursorY += instLines.length * 4.8;

      if (detailText) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(...COLOR_MUTED);
        const detailLines = doc.splitTextToSize(
          detailText,
          CONTENT_WIDTH - 34,
        ) as string[];
        doc.text(detailLines, MARGIN_X + 30, cursorY);
        cursorY += detailLines.length * 4.3;
      }

      cursorY += 2.5;
    }
  }

  // === 3. Program Kerja & Kontribusi di PPI ===
  if (member.contributions.length > 0) {
    drawSectionHeading("Program Kerja & Kontribusi di PPI Bartin");

    for (const contribution of member.contributions) {
      const lines = doc.splitTextToSize(
        normalizePdfText(contribution),
        CONTENT_WIDTH - 7,
      ) as string[];
      ensureSpace(lines.length * 4.8 + 2.5);

      doc.setFillColor(...COLOR_BURGUNDY);
      doc.circle(MARGIN_X + 1.8, cursorY - 1.2, 0.9, "F");

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.8);
      doc.setTextColor(...COLOR_INK);
      doc.text(lines, MARGIN_X + 6, cursorY);
      cursorY += lines.length * 4.8 + 2;
    }
  }

  // === 4. Pengalaman & Proyek ===
  if (member.experiences.length > 0) {
    drawSectionHeading("Pengalaman & Proyek");

    for (const exp of member.experiences) {
      const title = normalizePdfText(exp.title);
      const org = normalizePdfText(exp.organization);
      const expPeriod = normalizePdfText(exp.period);
      const descLines = doc.splitTextToSize(
        normalizePdfText(exp.description),
        CONTENT_WIDTH,
      ) as string[];

      ensureSpace(12 + descLines.length * 4.6);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(10.2);
      doc.setTextColor(...COLOR_INK);
      doc.text(title, MARGIN_X, cursorY);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(...COLOR_MUTED);
      doc.text(expPeriod, PAGE_WIDTH - MARGIN_X, cursorY, { align: "right" });
      cursorY += 4.6;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.setTextColor(...COLOR_BURGUNDY);
      doc.text(org, MARGIN_X, cursorY);
      cursorY += 4.8;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(...COLOR_INK);
      doc.text(descLines, MARGIN_X, cursorY);
      cursorY += descLines.length * 4.6 + 3.5;
    }
  }

  // === 5. Keahlian ===
  if (member.skills.length > 0) {
    drawSectionHeading("Keahlian");

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    let chipX = MARGIN_X;
    const chipHeight = 6.5;
    const chipGapX = 2.5;
    const chipGapY = 2.5;

    ensureSpace(chipHeight + 2);

    for (const skill of member.skills) {
      const label = normalizePdfText(skill);
      const textWidth = doc.getTextWidth(label);
      const chipWidth = textWidth + 6.5;

      if (chipX + chipWidth > PAGE_WIDTH - MARGIN_X) {
        chipX = MARGIN_X;
        cursorY += chipHeight + chipGapY;
        ensureSpace(chipHeight + 2);
      }

      doc.setFillColor(...COLOR_SURFACE);
      doc.setDrawColor(...COLOR_RULE);
      doc.setLineWidth(0.25);
      doc.roundedRect(chipX, cursorY - 4.4, chipWidth, chipHeight, 1.5, 1.5, "FD");

      doc.setTextColor(...COLOR_INK);
      doc.text(label, chipX + 3.25, cursorY);

      chipX += chipWidth + chipGapX;
    }
    cursorY += chipHeight + 3;
  }

  // === 6. Tautan Sosial ===
  const safeSocials = member.socials.filter((item) => isSafeHttpsUrl(item.url));
  if (safeSocials.length > 0) {
    drawSectionHeading("Tautan Sosial");

    for (const social of safeSocials) {
      ensureSpace(6);
      const platform = PLATFORM_LABELS[social.platform] ?? social.platform;
      const label = normalizePdfText(`${platform}: ${social.label}`);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.2);
      doc.setTextColor(...COLOR_INK);
      doc.text(label, MARGIN_X, cursorY);

      const urlX = MARGIN_X + Math.max(52, doc.getTextWidth(label) + 4);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(...COLOR_BURGUNDY);
      doc.textWithLink(social.url, urlX, cursorY, { url: social.url });
      cursorY += 5.5;
    }
  }

  // === Footer di setiap halaman ===
  const totalPages = doc.getNumberOfPages();
  for (let page = 1; page <= totalPages; page++) {
    doc.setPage(page);
    const footerY = PAGE_HEIGHT - 10;

    doc.setDrawColor(...COLOR_RULE);
    doc.setLineWidth(0.25);
    doc.line(MARGIN_X, footerY - 4, PAGE_WIDTH - MARGIN_X, footerY - 4);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...COLOR_MUTED);
    doc.text(
      normalizePdfText(`PPI Bartin · ${safeCabinet} (${safePeriod})`),
      MARGIN_X,
      footerY,
    );
    doc.text(`Halaman ${page} / ${totalPages}`, PAGE_WIDTH - MARGIN_X, footerY, {
      align: "right",
    });
  }

  doc.save(filename);
  return filename;
}
