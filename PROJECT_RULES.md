# Project Rules — Vertical 2.5D Animation (Remotion v4 + Three.js)

Aturan permanen proyek ini **wajib dipatuhi** pada setiap pengembangan episode maupun prototipe.

## 1. DILARANG RENDER VIDEO DI LOKAL
- Seluruh proses render video ke MP4 **WAJIB** dilakukan melalui **GitHub Actions** (`.github/workflows/render.yml`), **bukan** di laptop lokal.
- Di komputer lokal hanya diperbolehkan:
  - Instalasi dependensi (`npm install` / `npm ci`)
  - Pengecekan tipe dan sintaks TypeScript (`npx tsc --noEmit`)
  - Validasi kode / linter / unit check ringan
- **JANGAN** jalankan `remotion render` (atau `npx remotion render`) di terminal lokal.

## 2. PENYIMPANAN BERSIH (FINAL OUTPUT ONLY)
- Jangan menyimpan file render mentah, frame PNG sementara, atau cache berat ke repository maupun folder output.
- `.gitignore` wajib mengecualikan `out/`, `node_modules/`, `.remotion/`, `dist/`, dan file sementara lainnya (dengan tetap mengizinkan aset sumber di `public/assets/`).
- Output dari workflow GitHub Actions harus berupa **1 file MP4 final saja** (`yuv420p`, H.264) yang siap diunduh dan diunggah ke TikTok / YouTube Shorts.

## 3. ANIMASI WAJIB DETERMINISTIK (FRAME-BASED)
- Seluruh pergerakan kamera 3D, transformasi objek, animasi karakter, efek getar, dan subtitle **WAJIB** dikendalikan oleh API frame Remotion:
  - `useCurrentFrame()`
  - `useVideoConfig()`
  - `interpolate()`
  - `spring()`
  - `Easing`
- **DILARANG KERAS** memakai `useFrame` berbasis `delta`, `clock.elapsedTime`, `Date.now()`, `performance.now()`, `setTimeout`, atau `Math.random()` tanpa seed deterministik, karena tidak kompatibel dengan rendering frame-by-frame Remotion.
- Untuk nuansa kartun 2D, kuantisasi frame karakter dilakukan secara deterministik (contoh: **stepped 12 fps** dari timeline komposisi 30 fps).

## 4. KOMPATIBEL HEADLESS CPU (TANPA GPU)
- Runner GitHub Actions (`ubuntu-latest`) tidak memiliki GPU fisik.
- Gunakan geometri 3D ringan (stylized / low-poly) dan material sederhana (`MeshStandardMaterial` / `MeshBasicMaterial` tanpa post-processing berat).
- Batasi resolusi shadow map secara efisien (maksimal `1024x1024` untuk scene sederhana, frustum kamera bayangan ketat di sekitar area aksi).
- Konfigurasikan Remotion agar selalu memakai software WebGL renderer (`swangle`) dan timeout per frame yang cukup (`120000` ms) agar stabil di Linux headless.
