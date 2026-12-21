import { EventsCalendarVector } from "@/components/sections/public-events-illustration/events-calendar-vector";
import { EventsEmptyVector } from "@/components/sections/public-events-illustration/events-empty-vector";
import { PublicEventsEditorial } from "@/components/sections/public-events-illustration/public-events-editorial";
import { safeDb } from "@/lib/db/safe";
import { getAllEvents } from "@/server/data/events";

export const revalidate = 60;

export default async function PublicEventPage() {
  const events = await safeDb(() => getAllEvents(), [], "acara list");
  const items = events.slice(0, 10).map((event) => ({
    id: event.id,
    judul: event.judul,
    slug: event.slug,
    deskripsi: event.deskripsi,
    date: event.date,
    batasDaftar: event.batasDaftar,
    maxCapacity: event.maxCapacity,
    fileKey: event.fileKey,
    environment: event.environment,
    createdAt: event.createdAt,
    participants: event.participants.map((p) => ({
      user: { image: p.user.image },
    })),
  }));

  return (
    <div className="landing-grain relative isolate min-h-[calc(100svh-3.5rem)] w-full overflow-hidden border-b border-landing-border bg-landing-bg py-10 sm:py-14">
      {/* Cahaya ambient hangat di latar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 56% 44% at 82% 14%, color-mix(in srgb, var(--landing-burgundy-deep) 26%, transparent) 0%, transparent 72%), radial-gradient(ellipse 44% 40% at 14% 62%, color-mix(in srgb, var(--landing-lamp-glow) 6%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4">
        <header className="mb-8 flex flex-col gap-6 border-b border-landing-border pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-landing-cream-muted">
              Acara · PPI Bartın
              {items.length > 0 ? ` · ${items.length} kegiatan` : ""}
            </p>

            <h1
              className="mt-2.5 text-balance font-display text-4xl font-normal leading-[1.05] tracking-[-0.025em] text-landing-fg sm:text-5xl"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
            >
              Agenda kegiatan di Bartın.
            </h1>

            <p className="mt-3 max-w-md text-pretty text-sm leading-relaxed text-landing-cream-muted sm:text-[15px]">
              Jadwal kegiatan dan acara PPI Bartın — kajian, olahraga,
              peringatan hari besar, dan kegiatan kampus.
            </p>
          </div>

          <div className="hidden w-48 shrink-0 self-end sm:block sm:w-56">
            <EventsCalendarVector />
          </div>
        </header>

        {items.length === 0 ? (
          <EventsEmptyVector />
        ) : (
          <PublicEventsEditorial items={items} />
        )}
      </div>
    </div>
  );
}
