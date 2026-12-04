export const StorySection = () => {
  return (
    <section
      id="about"
      className="scroll-mt-14 border-t border-border px-4 py-10 sm:py-14 lg:px-8"
    >
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-disabled">
            Cerita singkat
          </p>
          <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.02em] text-text-primary sm:text-3xl">
            Dibuat oleh mahasiswa, untuk mahasiswa.
          </h2>
        </div>

        <div className="space-y-4 text-sm leading-relaxed text-text-secondary">
          <p>
            Setiap tahun, mahasiswa baru datang ke Bartın dan harus mencari tahu
            sendiri: di mana info acara, siapa yang harus dihubungi, kegiatan
            apa yang sedang berjalan. Informasinya sebenarnya ada, tapi tersebar
            — dan sering baru ketahuan setelah acaranya lewat.
          </p>
          <p>
            Portal ini dibuat untuk menjawab itu. Satu tempat di mana seluruh
            anggota PPI Bartın bisa membaca berita organisasi, melihat agenda
            kegiatan, mendaftar acara, dan mendapat notifikasi langsung saat ada
            hal baru — tanpa harus scroll ulang chat grup.
          </p>
        </div>
      </div>
    </section>
  );
};
