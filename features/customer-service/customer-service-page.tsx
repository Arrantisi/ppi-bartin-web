"use client";

import Link from "next/link";
import { IconArrowLeft } from "@tabler/icons-react";

import { HomeLayoutComponent } from "@/components/layout/home-layout";
import { CustomerServiceForm } from "./components/customer-service-form";

const CustomerServicePage = () => {
  return (
    <HomeLayoutComponent>
      <div className="mx-auto mb-16 w-full max-w-2xl space-y-6">
        <header className="border-b border-landing-border pb-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-surface/75 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-landing-cream-muted">
              <span
                aria-hidden="true"
                className="size-1.5 shrink-0 rounded-full bg-landing-lamp-glow"
              />
              Bantuan · Customer Service
            </span>
            <Link
              href="/home/profile"
              className="group inline-flex items-center gap-1.5 rounded-full border border-landing-border bg-landing-surface/75 px-3.5 py-1.5 text-xs font-medium text-landing-fg transition-colors hover:border-landing-fg/25 hover:bg-landing-surface hover:text-landing-lamp-glow"
            >
              <IconArrowLeft
                aria-hidden
                className="size-3.5 transition-transform group-hover:-translate-x-0.5"
              />
              Kembali
            </Link>
          </div>
          <h1
            className="mt-3 font-display text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-landing-fg sm:text-4xl"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            Customer{" "}
            <em className="italic text-landing-lamp-glow">Service</em>
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-landing-cream-muted">
            Kirim pesan untuk melaporkan bug, kendala, atau memberikan saran
            untuk aplikasi PPI Bartın.
          </p>
        </header>

        <div className="rounded-2xl border-2 border-landing-border bg-landing-surface/75 p-4 sm:p-6">
          <CustomerServiceForm />
        </div>
      </div>
    </HomeLayoutComponent>
  );
};

export default CustomerServicePage;
