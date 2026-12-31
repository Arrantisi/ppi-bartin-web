import * as z from "zod";

import { stripHtml } from "@/utils/meta-description";
import { isRichTextEmpty } from "@/utils/rich-text";

const electionTitleSchema = z
  .string()
  .min(4, "Judul pemilihan minimal 4 karakter")
  .max(120, "Judul terlalu panjang");

const electionSlugSchema = z
  .union([
    z
      .string()
      .min(3, "Slug minimal 3 karakter")
      .max(120, "Slug terlalu panjang")
      .regex(/^[a-z0-9-]+$/, "Slug hanya huruf kecil, angka, dan tanda -"),
    z.literal(""),
  ])
  .optional();

const electionPeriodSchema = z
  .string()
  .min(3, "Masa jabatan minimal 3 karakter")
  .max(40, "Masa jabatan terlalu panjang")
  .optional()
  .or(z.literal("").transform(() => undefined));

const electionTypeSchema = z.enum(["KETUA", "PASANGAN"]);

const electionWinnerRuleSchema = z.enum(["PLURALITY", "ABSOLUTE_MAJORITY"]);

const electionVoterScopeSchema = z.enum(["MEMBERS", "PENGURUS", "CUSTOM"]);

const electionResultVisibilitySchema = z.enum([
  "AFTER_CLOSE",
  "ADMIN_ONLY",
  "LIVE",
]);

const electionStatusSchema = z.enum([
  "DRAFT",
  "SCHEDULED",
  "OPEN",
  "CLOSED",
  "PUBLISHED",
  "ARCHIVED",
]);

const nullableDateSchema = z
  .union([z.date(), z.string().datetime(), z.string(), z.null()])
  .optional()
  .transform((v) => {
    if (v === null || v === undefined) return null;
    if (typeof v === "string") {
      const t = v.trim();
      if (t === "") return null;
      const d = new Date(t);
      if (isNaN(d.getTime())) return null;
      return d;
    }
    if (v instanceof Date) return v;
    return null;
  });

const candidateNumberSchema = z
  .number({ error: "Nomor urut wajib berupa angka" })
  .int("Nomor urut harus bilangan bulat")
  .min(1, "Nomor urut minimal 1");

const candidateNameSchema = z
  .string()
  .min(2, "Nama calon minimal 2 karakter")
  .max(80, "Nama calon terlalu panjang");

const candidateTextSchema = z
  .string()
  .max(5000, "Teks terlalu panjang")
  .optional()
  .or(z.literal("").transform(() => undefined));

// HTML dari RichTextEditor (toolbar basic). Panjang dibatasi berdasarkan teks
// tanpa tag; HTML mentah dibatasi lebih longgar agar markup tidak ikut dihitung.
// Konten kosong (mis. `<p></p>`) dinormalisasi menjadi undefined.
const candidateRichTextSchema = z
  .string()
  .max(20000, "Konten terlalu panjang")
  .refine(
    (v) => stripHtml(v).length <= 5000,
    "Teks terlalu panjang (maksimal 5000 karakter)",
  )
  .optional()
  .transform((v) => (v && !isRichTextEmpty(v) ? v : undefined));

export const createElectionSchema = z.object({
  title: electionTitleSchema,
  slug: electionSlugSchema,
  description: z.string().max(5000).optional().or(z.literal("").transform(() => undefined)),
  period: electionPeriodSchema,
  type: electionTypeSchema.default("KETUA"),
  openAt: nullableDateSchema,
  closeAt: nullableDateSchema,
  voterScope: electionVoterScopeSchema.default("MEMBERS"),
  winnerRule: electionWinnerRuleSchema.default("PLURALITY"),
  quorumPercent: z.preprocess(
    (v) => (v === "" || v === null || v === undefined ? undefined : Number(v)),
    z.number().int().min(0).max(100).optional(),
  ),
  resultVisibility: electionResultVisibilitySchema.default("AFTER_CLOSE"),
  requireQrScan: z.boolean().default(false),
});

export type TcreateElectionSchema = z.infer<typeof createElectionSchema>;

export const updateElectionSchema = createElectionSchema.partial().extend({
  status: electionStatusSchema.optional(),
});

export type TupdateElectionSchema = z.infer<typeof updateElectionSchema>;

export const candidateSchema = z.object({
  number: candidateNumberSchema,
  name: candidateNameSchema,
  imageKey: z.string().min(1).optional().or(z.literal("").transform(() => undefined)),
  wakilName: candidateNameSchema.optional().or(z.literal("").transform(() => undefined)),
  wakilImageKey: z.string().min(1).optional().or(z.literal("").transform(() => undefined)),
  vision: candidateTextSchema,
  mission: candidateRichTextSchema,
  program: candidateRichTextSchema,
  bio: candidateRichTextSchema,
  proposalFileKey: z.string().min(1).optional().or(z.literal("").transform(() => undefined)),
});

export type TcandidateSchema = z.infer<typeof candidateSchema>;
export type TcandidateInput = z.input<typeof candidateSchema>;

export const castVoteSchema = z.object({
  electionId: z.string().min(1, "Pemilihan tidak valid"),
  candidateId: z.string().min(1, "Calon tidak valid"),
  qrToken: z.string().min(1).optional(),
});

export type TcastVoteSchema = z.infer<typeof castVoteSchema>;

export const setElectionStatusSchema = z.object({
  electionId: z.string().min(1),
  to: electionStatusSchema,
  closeAt: z.string().optional().nullable(),
});

export type TsetElectionStatusSchema = z.infer<typeof setElectionStatusSchema>;

export const addElectionVotersSchema = z.object({
  electionId: z.string().min(1),
  voterIds: z.array(z.string().min(1)).min(1, "Pilih minimal 1 pemilih"),
});

export type TaddElectionVotersSchema = z.infer<typeof addElectionVotersSchema>;

export const setElectionVoterScopeSchema = z.object({
  electionId: z.string().min(1),
  scope: electionVoterScopeSchema,
});

export type TsetElectionVoterScopeSchema = z.infer<
  typeof setElectionVoterScopeSchema
>;

export const resetVoterVoteSchema = z.object({
  electionId: z.string().min(1),
  voterId: z.string().min(1),
});

export type TresetVoterVoteSchema = z.infer<typeof resetVoterVoteSchema>;

export const syncElectionVotersSheetSchema = z.object({
  electionId: z.string().min(1, "Pemilihan tidak valid"),
  sheetUrlOrId: z
    .string()
    .trim()
    .min(1, "Masukkan URL atau ID Google Sheet"),
  sheetRange: z
    .string()
    .trim()
    .max(120, "Nama tab/range terlalu panjang")
    .optional()
    .or(z.literal("").transform(() => undefined)),
  replaceExisting: z.boolean().default(false),
});

export type TsyncElectionVotersSheetSchema = z.infer<
  typeof syncElectionVotersSheetSchema
>;
