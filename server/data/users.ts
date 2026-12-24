"use server";

import { headers } from "next/headers";
import { getCurrentUserRole, studentAccount } from "../actions/account";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

const USER_LIST_ROLES = new Set(["ADMIN", "PENGURUS"]);

export const getProfileUser = async () => {
  const session = await studentAccount();
  return prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      fakultas: true,
      statusPelajar: true,
      angkatan: true,
      jurusan: true,
      id: true,
      username: true,
      name: true,
      nomorSiswa: true,
      email: true,
      image: true,
      alamat: true,
      bio: true,
      noTelephone: true,
      jenisKelamin: true,
      tanggalLahir: true,
      events: {
        select: {
          judul: true,
          id: true,
        },
      },
      participants: {
        select: {
          id: true,
          event: {
            select: {
              judul: true,
              date: true,
              slug: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
      },
      calendarEntries: {
        select: {
          id: true,
          title: true,
          date: true,
          time: true,
          location: true,
          category: true,
          description: true,
        },
      },
    },
  });
};
export type TgetProfileUser = Awaited<ReturnType<typeof getProfileUser>>;

export const getUsers = async () => {
  const role = await getCurrentUserRole();
  if (!USER_LIST_ROLES.has(role)) {
    throw new Error("Forbidden");
  }

  return await prisma.user.findMany({
    orderBy: {
      name: "desc",
    },
    select: {
      id: true,
      name: true,
      nomorSiswa: true,
      email: true,
      image: true,
      alamat: true,
      bio: true,
      noTelephone: true,
      jenisKelamin: true,
      tanggalLahir: true,
    },
  });
};

export type TgetUsers = Awaited<ReturnType<typeof getUsers>>[0];

export const checkNoSiswa = async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return null;
  return await prisma.user.findUnique({ where: { id: session.user.id } });
};
