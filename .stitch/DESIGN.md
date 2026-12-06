# Design System: NeoHepatica — Multi-Layer Verification Platform
**Project ID:** 4332035775579371373

## 1. Visual Theme & Atmosphere
An editorial, high-precision dark plum scientific instrument inspired by modern multi-layer clinical telemetry dashboards. The mood is calm, confident, and ultra-legible: deep plum obsidian surfaces (`#1E0D23`, `#2B1432`, `#3C1E42`) anchored by warm luminous peach (`#F6C89F`), dusty rose (`#B35C6E`), and soft cream ink (`#FBEFE4`). Atmospheric radial glows and subtle glassmorphic layering separate primary verification signals from secondary analytical benches without visual clutter.

## 2. Color Palette & Roles
- **Deep Plum Canvas (`#1E0D23`)** — Primary viewport background with subtle warm radial gradients.
- **Royal Plum Base (`#3C1E42`)** — Brand anchor, active elevated borders, and gradient endpoint.
- **Glass Plum Surface (`rgba(60, 30, 66, 0.42)`)** — Frosted translucent module containers with 1px hairline border (`rgba(246, 200, 159, 0.20)`).
- **Warm Peach (`#F6C89F`)** — Primary highlight, passing criteria badges, active navigation indicator, and gradient start.
- **Dusty Rose (`#B35C6E`)** — Secondary structural accent, gradient midpoint, hold/warning emphasis, and dashed falsification boundary.
- **Brand Signature Gradient (`linear-gradient(135deg, #F6C89F 0%, #B35C6E 50%, #3C1E42 100%)`)** — Top accent rules, primary CTA pills, and brand wordmark.
- **Soft Cream (`#FBEFE4`)** — High-contrast primary body text and tabular numerical readouts.

## 3. Typography Rules
- **Display & Headings (`Space Grotesk`)** — Geometric scientific authority with tight tracking (`-0.025em`) and weight-driven hierarchy (`600–700`).
- **Body & UI Controls (`Plus Jakarta Sans`)** — Crisp, balanced legibility for Indonesian laboratory copy, criteria lists, and navigation tabs (`400–700`).
- **Data & Coordinates (`JetBrains Mono`)** — Strictly `tabular-nums` for fold-change ratios, clearance rates (`mL/menit/kg`), age-ruler ticks, and the Certificate of Analysis (`CoA`).

## 4. Component Stylings
- **Top Sticky Navigation Bar:** Frosted translucent plum header (`backdrop-filter: blur(16px)`) with the NeoHepatica emblem, 4 layered page-view tabs (*Ringkasan & Verifikasi*, *Input & Sertifikat CoA*, *Jembatan PK & Kepekaan*, *Rujukan & Metodologi*), and a permanent `SIMULASI` indicator pill.
- **Scenario Switcher Pills:** Tactile 3-card selector strip (`1 Batch Terkalibrasi`, `2 Organoid Gagal Matang`, `3 Konfigurasi Dewasa`) with keyboard shortcut badges (`1`, `2`, `3`) and crisp state transitions (`transform`, `border-color`, `box-shadow`).
- **Cards & Panels:** Generously rounded corners (`18px` outer, `12px` inner metric tiles), soft hairline top highlight, and diffused plum shadow.
- **Verdict Gate Banner:** Distinct semantic shapes & fills — Warm Peach solid (`LOLOS`), Dusty Rose (`DITAHAN`), and Dark Plum with bold dashed rose border (`DITOLAK`) — ensuring color-blind accessibility alongside check/pause/cross icons.

## 5. Layout & Layering Principles
- Multi-layer tabbed architecture prevents vertical fatigue and keeps every page clean, spacious, and scannable at both `1366×768` and `1920×1080`.
- Smooth view transitions (`opacity` + `translateY` 10px over `280ms cubic-bezier(0.2, 0.8, 0.2, 1)`) when switching layers or loading scenarios.
- Zero external AI/LLM wording; strictly scientific pharmacokinetics terminology (*well-stirred model*, physiological scaling, sensitivity analysis).
