"use client";

import { motion } from "motion/react";

export type FeatureSceneKey = "news" | "events" | "notifications" | "finance";

type FeatureVectorSceneProps = {
  scene: FeatureSceneKey;
  isActive: boolean;
  reduced: boolean;
};

export function FeatureVectorScene({
  scene,
  isActive,
  reduced,
}: FeatureVectorSceneProps) {
  const animateActive = isActive && !reduced;

  if (scene === "news") {
    return (
      <svg
        viewBox="0 0 232 140"
        fill="none"
        aria-hidden="true"
        className="block h-auto w-full select-none"
      >
        {/* Halo latar hangat */}
        <circle
          cx="116"
          cy="70"
          r="54"
          fill="var(--landing-lamp-glow)"
          fillOpacity={isActive ? 0.14 : 0.05}
          style={{ transition: "fill-opacity 350ms ease" }}
        />

        <ellipse
          cx="116"
          cy="126"
          rx="62"
          ry="5"
          fill="var(--landing-fg)"
          fillOpacity="0.08"
        />

        {/* Lembar arsip belakang miring */}
        <g transform="rotate(-4 110 72)">
          <rect
            x="48"
            y="24"
            width="124"
            height="92"
            rx="12"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-ink)"
            strokeWidth="2.2"
          />
        </g>

        {/* Lembar Buletin Utama Butter Cream */}
        <motion.g
          animate={animateActive ? { y: [-2.5, 2.5, -2.5] } : { y: 0 }}
          transition={
            animateActive
              ? { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.3 }
          }
        >
          <rect
            x="54"
            y="22"
            width="124"
            height="92"
            rx="12"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
          />

          {/* Pita masthead RESMI */}
          <rect
            x="68"
            y="35"
            width="44"
            height="14"
            rx="7"
            fill="var(--landing-burgundy)"
          />
          <text
            x="90"
            y="45"
            textAnchor="middle"
            fill="var(--landing-cream)"
            fontSize="7.5"
            fontWeight="800"
            letterSpacing="0.08em"
            fontFamily="var(--font-mono)"
          >
            RESMI
          </text>

          {/* Tanggal garis tipis kanan */}
          <rect
            x="138"
            y="39"
            width="26"
            height="5"
            rx="2.5"
            fill="var(--landing-wood)"
            fillOpacity="0.45"
          />

          {/* Baris judul & isi berita */}
          <rect
            x="68"
            y="58"
            width="94"
            height="8"
            rx="4"
            fill="var(--landing-ink)"
          />
          <rect
            x="68"
            y="73"
            width="78"
            height="6"
            rx="3"
            fill="var(--landing-ink)"
            fillOpacity="0.65"
          />
          <rect
            x="68"
            y="85"
            width="60"
            height="6"
            rx="3"
            fill="var(--landing-wood)"
            fillOpacity="0.55"
          />

          {/* Lencana Segel Verifikasi di sudut kanan bawah */}
          <circle
            cx="166"
            cy="102"
            r="16"
            fill="var(--landing-leaf)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
          />
          <path
            d="M160 102L164 106L172.5 97.5"
            stroke="var(--landing-cream)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.g>

        {/* Bintang Sparkle */}
        <motion.path
          d="M194 28L196.2 33.8L202 36L196.2 38.2L194 44L191.8 38.2L186 36L191.8 33.8L194 28Z"
          fill="var(--landing-lamp-glow)"
          style={{ transformOrigin: "194px 36px" }}
          animate={
            reduced
              ? undefined
              : { scale: [0.85, 1.18, 0.85], opacity: [0.55, 1, 0.55] }
          }
          transition={
            reduced
              ? undefined
              : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
          }
        />
      </svg>
    );
  }

  if (scene === "events") {
    return (
      <svg
        viewBox="0 0 232 140"
        fill="none"
        aria-hidden="true"
        className="block h-auto w-full select-none"
      >
        <circle
          cx="116"
          cy="70"
          r="54"
          fill="var(--landing-lamp-glow)"
          fillOpacity={isActive ? 0.14 : 0.05}
          style={{ transition: "fill-opacity 350ms ease" }}
        />

        <ellipse
          cx="116"
          cy="126"
          rx="68"
          ry="5"
          fill="var(--landing-fg)"
          fillOpacity="0.08"
        />

        {/* Kalender Vektor 2D di sisi kiri */}
        <g>
          <rect
            x="38"
            y="24"
            width="102"
            height="92"
            rx="13"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
          />
          {/* Kepala kalender burgundy */}
          <path
            d="M38 37C38 29.8203 43.8203 24 51 24H127C134.18 24 140 29.8203 140 37V46H38V37Z"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
          />
          {/* Ring kalender */}
          <line
            x1="64"
            y1="17"
            x2="64"
            y2="29"
            stroke="var(--landing-fg)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <line
            x1="114"
            y1="17"
            x2="114"
            y2="29"
            stroke="var(--landing-fg)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Grid tanggal */}
          <rect
            x="52"
            y="57"
            width="18"
            height="15"
            rx="4"
            fill="var(--landing-ink)"
            fillOpacity="0.14"
          />
          <motion.rect
            x="80"
            y="57"
            width="18"
            height="15"
            rx="4"
            fill="var(--landing-leaf)"
            stroke="var(--landing-ink)"
            strokeWidth="1.8"
            animate={animateActive ? { scale: [1, 1.1, 1] } : { scale: 1 }}
            transition={
              animateActive
                ? { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.2 }
            }
            style={{ transformOrigin: "89px 64.5px" }}
          />
          <rect
            x="108"
            y="57"
            width="18"
            height="15"
            rx="4"
            fill="var(--landing-ink)"
            fillOpacity="0.14"
          />
          <rect
            x="52"
            y="81"
            width="18"
            height="15"
            rx="4"
            fill="var(--landing-ink)"
            fillOpacity="0.14"
          />
          <rect
            x="80"
            y="81"
            width="18"
            height="15"
            rx="4"
            fill="var(--landing-ink)"
            fillOpacity="0.14"
          />
        </g>

        {/* Tiket Pendaftaran 1-Klik Vektor 2D di kanan bawah */}
        <motion.g
          animate={
            animateActive
              ? { x: [0, -5, 0], y: [0, -3, 0] }
              : { x: 0, y: 0 }
          }
          transition={
            animateActive
              ? { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.3 }
          }
        >
          <g transform="rotate(3 154 94)">
            <path
              d="M108 74H196V88C191.5 88 188 91.5 188 96C188 100.5 191.5 104 196 104V118H108V104C112.5 104 116 100.5 116 96C116 91.5 112.5 88 108 88V74Z"
              fill="var(--landing-cream-soft)"
              stroke="var(--landing-ink)"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <line
              x1="136"
              y1="78"
              x2="136"
              y2="114"
              stroke="var(--landing-ink)"
              strokeOpacity="0.35"
              strokeWidth="1.8"
              strokeDasharray="3 3"
            />
            <circle cx="123" cy="96" r="7" fill="var(--landing-leaf)" />
            <path
              d="M119.8 96L122 98.2L126.5 93.8"
              stroke="var(--landing-cream)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect
              x="146"
              y="88"
              width="34"
              height="6"
              rx="3"
              fill="var(--landing-burgundy)"
            />
            <rect
              x="146"
              y="99"
              width="24"
              height="5"
              rx="2.5"
              fill="var(--landing-ink)"
              fillOpacity="0.6"
            />
          </g>
        </motion.g>
      </svg>
    );
  }

  if (scene === "notifications") {
    return (
      <svg
        viewBox="0 0 232 140"
        fill="none"
        aria-hidden="true"
        className="block h-auto w-full select-none"
      >
        <circle
          cx="116"
          cy="66"
          r="54"
          fill="var(--landing-lamp-glow)"
          fillOpacity={isActive ? 0.15 : 0.05}
          style={{ transition: "fill-opacity 350ms ease" }}
        />

        <ellipse
          cx="116"
          cy="132"
          rx="64"
          ry="4.5"
          fill="var(--landing-fg)"
          fillOpacity="0.08"
        />

        {/* Gelombang bunyi kiri & kanan lonceng */}
        <motion.path
          d="M72 40C65 47 65 59 72 66"
          stroke="var(--landing-lamp-glow)"
          strokeWidth="2.4"
          strokeLinecap="round"
          animate={
            reduced
              ? undefined
              : { opacity: isActive ? [0.25, 1, 0.25] : 0.35 }
          }
          transition={
            reduced
              ? undefined
              : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
          }
        />
        <motion.path
          d="M62 33C52 44 52 62 62 73"
          stroke="var(--landing-lamp-glow)"
          strokeOpacity="0.6"
          strokeWidth="2.2"
          strokeLinecap="round"
          animate={
            reduced
              ? undefined
              : { opacity: isActive ? [0.15, 0.8, 0.15] : 0.2 }
          }
          transition={
            reduced
              ? undefined
              : {
                  duration: 1.6,
                  delay: 0.25,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        />
        <motion.path
          d="M160 40C167 47 167 59 160 66"
          stroke="var(--landing-lamp-glow)"
          strokeWidth="2.4"
          strokeLinecap="round"
          animate={
            reduced
              ? undefined
              : { opacity: isActive ? [0.25, 1, 0.25] : 0.35 }
          }
          transition={
            reduced
              ? undefined
              : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
          }
        />
        <motion.path
          d="M170 33C180 44 180 62 170 73"
          stroke="var(--landing-lamp-glow)"
          strokeOpacity="0.6"
          strokeWidth="2.2"
          strokeLinecap="round"
          animate={
            reduced
              ? undefined
              : { opacity: isActive ? [0.15, 0.8, 0.15] : 0.2 }
          }
          transition={
            reduced
              ? undefined
              : {
                  duration: 1.6,
                  delay: 0.25,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        />

        {/* Lonceng Vektor 2D Berayun */}
        <motion.g
          style={{ transformOrigin: "116px 22px" }}
          animate={
            animateActive
              ? { rotate: [-9, 9, -6, 6, 0] }
              : { rotate: 0 }
          }
          transition={
            animateActive
              ? {
                  duration: 2.2,
                  repeat: Infinity,
                  repeatDelay: 0.6,
                  ease: "easeInOut",
                }
              : { duration: 0.3 }
          }
        >
          {/* Gantungan lonceng */}
          <circle
            cx="116"
            cy="22"
            r="5"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.2"
          />
          {/* Bandul bawah lonceng */}
          <circle
            cx="116"
            cy="74"
            r="7"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2.2"
          />
          {/* Kubah lonceng */}
          <path
            d="M92 68C92 68 95 61 95 49C95 37.402 104.402 28 116 28C127.598 28 137 37.402 137 49C137 61 140 68 140 68H92Z"
            fill="var(--landing-lamp-bright)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <rect
            x="88"
            y="66"
            width="56"
            height="7"
            rx="3.5"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.2"
          />
          {/* Titik badge merah burgundy di lonceng */}
          <circle
            cx="133"
            cy="33"
            r="6.5"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
          />
        </motion.g>

        {/* Kartu Push Notification Toast di bawah lonceng */}
        <motion.g
          animate={animateActive ? { y: [2, -2, 2] } : { y: 0 }}
          transition={
            animateActive
              ? { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.3 }
          }
        >
          <rect
            x="46"
            y="92"
            width="140"
            height="32"
            rx="10"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
          />
          <circle cx="62" cy="108" r="6" fill="var(--landing-burgundy)" />
          <rect
            x="76"
            y="101"
            width="64"
            height="6"
            rx="3"
            fill="var(--landing-ink)"
          />
          <rect
            x="76"
            y="111"
            width="44"
            height="5"
            rx="2.5"
            fill="var(--landing-wood)"
            fillOpacity="0.55"
          />
          <circle cx="171" cy="108" r="4" fill="var(--landing-leaf)" />
        </motion.g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 232 140"
      fill="none"
      aria-hidden="true"
      className="block h-auto w-full select-none"
    >
      <circle
        cx="116"
        cy="70"
        r="54"
        fill="var(--landing-lamp-glow)"
        fillOpacity={isActive ? 0.14 : 0.05}
        style={{ transition: "fill-opacity 350ms ease" }}
      />

      <ellipse
        cx="116"
        cy="128"
        rx="66"
        ry="5"
        fill="var(--landing-fg)"
        fillOpacity="0.08"
      />

      {/* Lembar Buku Besar Keuangan Terbuka (tanpa angka palsu) */}
      <rect
        x="42"
        y="22"
        width="142"
        height="96"
        rx="12"
        fill="var(--landing-cream)"
        stroke="var(--landing-ink)"
        strokeWidth="2.4"
      />

      {/* Garis bantu horizontal buku besar */}
      <line
        x1="58"
        y1="44"
        x2="168"
        y2="44"
        stroke="var(--landing-ink)"
        strokeOpacity="0.16"
        strokeWidth="1.8"
        strokeDasharray="4 4"
      />
      <line
        x1="58"
        y1="68"
        x2="168"
        y2="68"
        stroke="var(--landing-ink)"
        strokeOpacity="0.16"
        strokeWidth="1.8"
        strokeDasharray="4 4"
      />
      <line
        x1="58"
        y1="96"
        x2="168"
        y2="96"
        stroke="var(--landing-ink)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* 4 Batang Buku Besar Visual */}
      <rect
        x="66"
        y="68"
        width="14"
        height="28"
        rx="4"
        fill="var(--landing-cream-soft)"
        stroke="var(--landing-ink)"
        strokeWidth="2"
      />
      <motion.rect
        x="90"
        y="52"
        width="14"
        height="44"
        rx="4"
        fill="var(--landing-burgundy)"
        stroke="var(--landing-ink)"
        strokeWidth="2"
        style={{ transformOrigin: "97px 96px" }}
        animate={animateActive ? { scaleY: [1, 0.86, 1] } : { scaleY: 1 }}
        transition={
          animateActive
            ? { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.3 }
        }
      />
      <rect
        x="114"
        y="60"
        width="14"
        height="36"
        rx="4"
        fill="var(--landing-cream-soft)"
        stroke="var(--landing-ink)"
        strokeWidth="2"
      />
      <motion.rect
        x="138"
        y="38"
        width="14"
        height="58"
        rx="4"
        fill="var(--landing-leaf)"
        stroke="var(--landing-ink)"
        strokeWidth="2"
        style={{ transformOrigin: "145px 96px" }}
        animate={animateActive ? { scaleY: [1, 1.08, 1] } : { scaleY: 1 }}
        transition={
          animateActive
            ? { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.3 }
        }
      />

      {/* Kaca Pembesar Audit Transparan yang Bergeser Halus */}
      <motion.g
        animate={
          animateActive
            ? { x: [-12, 8, -12], y: [2, -5, 2] }
            : { x: 0, y: 0 }
        }
        transition={
          animateActive
            ? { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.3 }
        }
      >
        {/* Gagang kaca pembesar */}
        <line
          x1="171"
          y1="89"
          x2="191"
          y2="109"
          stroke="var(--landing-burgundy)"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <line
          x1="171"
          y1="89"
          x2="191"
          y2="109"
          stroke="var(--landing-ink)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Lensa kaca pembesar */}
        <circle
          cx="156"
          cy="74"
          r="20"
          fill="var(--landing-lamp-bright)"
          fillOpacity="0.22"
          stroke="var(--landing-ink)"
          strokeWidth="2.8"
        />
        <circle
          cx="156"
          cy="74"
          r="16.5"
          stroke="var(--landing-cream)"
          strokeWidth="2"
        />
        {/* Kilau kaca */}
        <path
          d="M147 65C149.5 62.5 153 61.5 156.5 62"
          stroke="var(--landing-cream)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </motion.g>
    </svg>
  );
}
