import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    id: "apa-itu-portal",
    question: "Apa itu Portal PPI Bartın?",
    answer:
      "Portal PPI Bartın adalah ruang digital resmi untuk anggota Persatuan Pelajar Indonesia di Bartın. Di sini kamu bisa membaca berita, melihat agenda, mendaftar kegiatan, dan mengakses informasi organisasi dalam satu tempat.",
  },
  {
    id: "siapa-yang-bisa-masuk",
    question: "Siapa yang bisa masuk ke portal?",
    answer:
      "Portal ini diperuntukkan bagi mahasiswa dan anggota PPI Bartın. Untuk masuk, gunakan akun Google kamu lalu lengkapi profil saat pertama kali daftar.",
  },
  {
    id: "cara-daftar-acara",
    question: "Bagaimana cara mendaftar acara?",
    answer:
      "Masuk ke portal, buka menu Acara, lalu pilih kegiatan yang ingin kamu ikuti. Jika pendaftaran dibuka, kamu bisa langsung mengisi form pendaftaran dari halaman acara tersebut.",
  },
  {
    id: "apakah-gratis",
    question: "Apakah portal ini gratis?",
    answer:
      "Ya. Portal ini gratis digunakan oleh anggota PPI Bartın untuk mengakses informasi dan mengikuti kegiatan organisasi.",
  },
  {
    id: "laporan-keuangan",
    question: "Di mana saya bisa melihat laporan keuangan?",
    answer:
      "Laporan keuangan bisa dibuka lewat bagian Transparansi Keuangan di halaman ini. Setelah masuk portal, kamu juga bisa mengakses ringkasan keuangan dari menu yang tersedia.",
  },
  {
    id: "kendala-akun",
    question: "Saya mengalami kendala saat masuk. Ke mana harus menghubungi?",
    answer: (
      <>
        Kamu bisa menghubungi admin melalui Instagram{" "}
        <a
          className="underline underline-offset-4 hover:text-text-primary"
          href="https://www.instagram.com/ppibartin/"
          rel="noopener noreferrer"
          target="_blank"
        >
          @ppibartin
        </a>{" "}
        atau kirim pesan lewat halaman{" "}
        <Link
          className="underline underline-offset-4 hover:text-text-primary"
          href="/home/customer-service"
        >
          Bantuan
        </Link>{" "}
        setelah masuk ke portal.
      </>
    ),
  },
];

export const FaqSection = () => {
  return (
    <section
      id="faq"
      className="scroll-mt-14 border-t border-border px-4 py-10 sm:py-14 lg:px-8"
    >
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-disabled">
            FAQ
          </p>
          <h2 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-text-primary sm:text-2xl">
            Pertanyaan yang sering diajukan
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-text-secondary">
            Beberapa hal yang biasanya ditanyakan anggota soal portal dan cara
            menggunakannya.
          </p>
        </div>

        <Accordion className="w-full">
          {faqs.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
