-- Role KPU untuk pengelola/pengawas pemilihan ketua.
-- ADMIN tetap diizinkan sebagai superuser di level aplikasi.
ALTER TYPE "Role" ADD VALUE IF NOT EXISTS 'KPU';
