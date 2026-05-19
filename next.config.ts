import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Move build output off NTFS to ext4 — Turbopack's RocksDB persistence
  // fails with I/O errors on NTFS (ntfs-3g) on Linux.
  distDir: process.env.NEXT_DIST_DIR ?? "/home/khaled/.next-commonwealth",
};

export default nextConfig;
