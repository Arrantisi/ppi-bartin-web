"use server";

import { studentAccount } from "@/server/actions/account";
import { prisma } from "@/lib/db";
import { TcreateEventSchema } from "@/schemas/event";
import { revalidatePath } from "next/cache";
import { TServerPrompt } from "@/types";
import { createSlug } from "@/utils/slug";
import { endOfDay } from "date-fns/endOfDay";
import { isBefore } from "date-fns/isBefore";
import { sendPushToAll } from "@/lib/push/server";
import { deleteUploadedFile } from "./delete-upload";

const MAX_CANCEL_PER_EVENT = 2;

const revalidateEventPaths = (slug?: string) => {
  revalidatePath("/home");
  revalidatePath("/home/acara");
  revalidatePath("/acara");
  if (slug) {
    revalidatePath(`/home/acara/${slug}`);
    revalidatePath(`/acara/${slug}`);
  }
};

export const cancelParticipant = async (
  eventId: string,
  participantsId: string,
): Promise<TServerPrompt> => {
  try {
    const { user } = await studentAccount();

    const [cancelCount, event] = await Promise.all([
      prisma.cancelLog.count({
        where: {
          eventId,
          userId: user.id,
        },
      }),
      prisma.events.findUnique({
        where: { id: eventId },
        select: { slug: true },
      }),
    ]);

    if (cancelCount >= MAX_CANCEL_PER_EVENT) {
      return {
        success: false,
        error: `Kamu sudah mencapai batas maksimal pembatalan (${MAX_CANCEL_PER_EVENT}/${MAX_CANCEL_PER_EVENT}) untuk acara ini.`,
      };
    }

    await prisma.$transaction([
      prisma.participants.delete({
        where: {
          id: participantsId,
          userId: user.id,
          eventId,
        },
      }),
      prisma.cancelLog.create({
        data: {
          eventId,
          userId: user.id,
        },
      }),
    ]);

    revalidateEventPaths(event?.slug);

    const nextCancelCount = cancelCount + 1;
    const remaining = MAX_CANCEL_PER_EVENT - nextCancelCount;

    return {
      message:
        remaining <= 0
          ? `Pembatalan ke-${nextCancelCount}/${MAX_CANCEL_PER_EVENT} tercatat. Kamu tidak dapat mendaftar ulang ke acara ini.`
          : `Pembatalan ke-${nextCancelCount}/${MAX_CANCEL_PER_EVENT} tercatat. Sisa kesempatan batal: ${remaining} kali lagi.`,
      success: true,
      data: undefined,
    };
  } catch (error) {
    console.error("Error cancelParticipant:", error);
    return {
      error: "Terjadi masalah pada server saat membatalkan partisipasi",
      success: false,
    };
  }
};

export const createAcara = async ({
  judul,
  deskripsi,
  date,
  lokasi,
  maxCapacity,
  batasDaftar,
  fileKey,
  environment,
}: TcreateEventSchema): Promise<TServerPrompt> => {
  const { user } = await studentAccount();

  const slug = createSlug(judul);

  try {
    await prisma.events.create({
      data: {
        batasDaftar,
        fileKey,
        slug,
        judul,
        userId: user.id,
        deskripsi,
        maxCapacity,
        date,
        lokasi,
        environment,
      },
    });

    if (environment === "production") {
      await sendPushToAll({
        title: "Acara Baru di PPI Bartin!",
        message: `Ada acara: ${judul}. Yuk cek detailnya!`,
        url: `/acara/${slug}`,
      });
    }

    return {
      success: true,
      data: undefined,
      message: "berhasil membuat acara",
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: "masalah pada server create acara, silahkan hubungi admin",
    };
  }
};

export const updateAcara = async (
  slug: string,
  {
    judul,
    deskripsi,
    date,
    lokasi,
    maxCapacity,
    batasDaftar,
    fileKey,
    environment,
  }: TcreateEventSchema,
): Promise<TServerPrompt> => {
  const { user } = await studentAccount();

  try {
    const updattedSlug = createSlug(judul);
    const ownedEvent = await prisma.events.findFirst({
      where: { slug, userId: user.id },
      select: { id: true, fileKey: true },
    });
    if (!ownedEvent) {
      return {
        success: false,
        error: "Kamu tidak memiliki akses untuk mengubah acara ini",
      };
    }

    await prisma.events.update({
      where: { id: ownedEvent.id },
      data: {
        batasDaftar,
        fileKey,
        slug: updattedSlug,
        judul,
        deskripsi,
        maxCapacity,
        date,
        lokasi,
        environment,
      },
    });

    if (ownedEvent.fileKey && ownedEvent.fileKey !== fileKey) {
      await deleteUploadedFile(ownedEvent.fileKey);
    }

    revalidatePath("/home/acara");
    return {
      success: true,
      data: undefined,
      message: "Acara berhasil di update",
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: "masalah pada server update acara",
    };
  }
};

export const deleteEvent = async (eventId: string): Promise<TServerPrompt> => {
  const { user } = await studentAccount();

  try {
    const event = await prisma.events.findUnique({
      where: { id: eventId, userId: user.id },
      select: { fileKey: true },
    });

    if (!event) {
      return { success: false, error: "Acara tidak ditemukan" };
    }

    await prisma.events.delete({
      where: { id: eventId, userId: user.id },
    });

    if (event.fileKey) {
      await deleteUploadedFile(event.fileKey);
    }

    return {
      success: true,
      data: undefined,
      message: "Acara telah di hapus dari draft",
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: "masalah pada server delete acara",
    };
  }
};

export const joinEvent = async (eventId: string): Promise<TServerPrompt> => {
  try {
    const { user } = await studentAccount();

    const [cancelCount, event] = await Promise.all([
      prisma.cancelLog.count({
        where: {
          eventId,
          userId: user.id,
        },
      }),
      prisma.events.findUnique({
        where: { id: eventId },
        include: {
          _count: {
            select: {
              participants: true,
            },
          },
          participants: {
            where: { userId: user.id },
          },
        },
      }),
    ]);

    if (cancelCount >= MAX_CANCEL_PER_EVENT) {
      return {
        success: false,
        error: "Kamu sudah diblokir dari acara ini karena mencapai batas pembatalan.",
      };
    }

    if (!event) {
      return {
        error: "Acara tidak ditemukan",
        success: false,
      };
    }

    if (event.participants.length > 0) {
      return {
        success: false,
        error: "Kamu sudah terdaftar di acara ini",
      };
    }

    if (isBefore(endOfDay(event.batasDaftar), new Date())) {
      return {
        success: false,
        error: "Pendaftaran acara ini sudah berakhir",
      };
    }

    if (event._count.participants >= event.maxCapacity) {
      return {
        error: "Kapasitas acara sudah penuh",
        success: false,
      };
    }

    await prisma.participants.create({
      data: {
        eventId,
        userId: user.id,
      },
    });

    revalidateEventPaths(event.slug);

    return {
      success: true,
      data: undefined,
      message: "Kamu berhasil mendaftar acara ini",
    };
  } catch (error) {
    console.error("Error joinEvent:", error);
    return {
      success: false,
      error: "Terjadi masalah pada server saat mendaftar acara",
    };
  }
};

export const publishAcara = async (slug: string): Promise<TServerPrompt> => {
  const { user } = await studentAccount();

  try {
    const ownedEvent = await prisma.events.findFirst({
      where: { slug, userId: user.id },
      select: { id: true },
    });
    if (!ownedEvent) {
      return {
        success: false,
        error: "Kamu tidak memiliki akses untuk publish acara ini",
      };
    }

    await prisma.events.update({
      where: { id: ownedEvent.id },
      data: {},
    });

    return {
      success: true,
      data: undefined,
      message: "acara berhasil di publish",
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: "masalah pada server publish acara",
    };
  }
};
