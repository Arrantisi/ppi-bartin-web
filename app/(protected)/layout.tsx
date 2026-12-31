import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { NotificationAlert } from "@/components/notification-alert";
import { isElectionEnabledForMembers } from "@/server/data/election-setting";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const student = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      nomorSiswa: true,
      username: true,
      fakultas: true,
      jurusan: true,
      angkatan: true,
      statusPelajar: true,
      jenisKelamin: true,
      image: true,
    },
  });

  if (!student?.nomorSiswa) {
    redirect("/register-profile");
  }

  if (!student.username) {
    redirect("/complete-profile");
  }

  const isProfileComplete =
    Boolean(
      student.fakultas &&
        student.jurusan &&
        student.angkatan &&
        student.statusPelajar &&
        student.jenisKelamin &&
        student.image,
    );

  if (!isProfileComplete) {
    redirect("/complete-profile");
  }

  const electionEnabled = await isElectionEnabledForMembers();

  return (
    <>
      <NotificationAlert electionEnabled={electionEnabled} />
      {children}
    </>
  );
}
