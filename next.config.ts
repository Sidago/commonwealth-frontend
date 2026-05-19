import type { NextConfig } from "next";
import path from "path";

// path.resolve ensures an already-absolute path stays absolute.
// Next.js internally uses path.join(projectRoot, distDir) which would mangle
// a leading-slash path on NTFS (ntfs-3g) mounted volumes — path.resolve
// prevents that by expanding the path before Next.js touches it.
const distDir = path.resolve(
  process.env.NEXT_DIST_DIR ?? "/home/khaled/.next-commonwealth",
);

const nextConfig: NextConfig = {
  // Move build output off NTFS to ext4 — Turbopack's RocksDB persistence
  // fails with I/O errors on NTFS (ntfs-3g) on Linux.
  distDir,
};

export default nextConfig;
