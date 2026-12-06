# Design System: NeoHepatica — Multi-Layer Verification Platform
**Project ID:** 4332035775579371373

## 1. Visual Theme & Atmosphere
An editorial, smooth dark plum scientific instrument modeled after clean clinical telemetry dashboards. The mood is calm, fluid, and refined: deep plum obsidian surfaces (`#19091E`, `#240F2A`, `#3C1E42`) anchored by warm luminous peach (`#F6C89F`), dusty rose (`#B35C6E`), and soft cream ink (`#FBEFE4`). Ambient concentric wave lines and frosted glass layering keep focus on primary verification signals.

## 2. Color Palette & Roles
- **Deep Plum Canvas (`#19091E`)** — Primary viewport background with subtle warm radial gradients.
- **Royal Plum Base (`#3C1E42`)** — Brand anchor, active elevated borders, and gradient endpoint.
- **Glass Plum Surface (`rgba(60, 30, 66, 0.34)`)** — Frosted translucent module containers (`backdrop-filter: blur(12px)`) with hairline border (`rgba(246, 200, 159, 0.17)`).
- **Warm Peach (`#F6C89F`)** — Primary highlight, passing criteria badges, active navigation indicator, and gradient start.
- **Dusty Rose (`#B35C6E`)** — Secondary structural accent, gradient midpoint, hold emphasis, and dashed falsification boundary.
- **Brand Signature Gradient (`linear-gradient(135deg, #F6C89F 0%, #B35C6E 50%, #3C1E42 100%)`)** — Top accent rules, primary CTA pills, and brand wordmark.
- **Soft Cream (`#FBEFE4`)** — High-contrast primary body text and numerical readouts.

## 3. Typography Rules
- **Display & Headings (`Outfit`)** — Smooth, contemporary geometric-humanist curves (`600–700`) with tight, fluid tracking (`-0.02em`), also used for large KPI numbers with `tabular-nums` so numbers never look boxy or stiff.
- **Body & UI Controls (`Plus Jakarta Sans`)** — Soft, balanced readability for Indonesian laboratory copy, criteria lists, and navigation tabs (`400–700`).
- **Certificate & Code (`IBM Plex Mono`)** — Clean monospace strictly for the Certificate of Analysis (`CoA`) block, keyboard hints, and tiny status tags.

## 4. Component Stylings
- **Opening Access Gate (`Halaman Pembuka`):** Split frosted card with editorial showcase on the left and local demo access gate on the right (`Coba akun demo` one-click button + manual `demo` / `neo2026` credentials + explicit local-browser simulation notice).
- **Top Sticky Navigation Bar:** Frosted translucent plum header (`backdrop-filter: blur(18px)`) with the NeoHepatica emblem, 4 layered page-view tabs (*Ringkasan & Verifikasi*, *Input & Sertifikat CoA*, *Jembatan PK & Kepekaan*, *Rujukan & Metodologi*), active user/batch status pill, and a button to return to the opening screen.
- **Scenario Switcher Pills:** Tactile 3-card selector strip (`1 Batch terkalibrasi`, `2 Organoid gagal matang`, `3 Konfigurasi dewasa`) with smooth state transitions.
- **Verdict Gate Banner:** Distinct semantic shapes & fills — Warm Peach solid (`LOLOS`), Dusty Rose (`DITAHAN`), and Dark Plum with bold dashed rose border (`DITOLAK`).

## 5. Layout & Motion Principles
- Smooth opening-gate dissolve (`350ms`) into the 4-layer workbench (`280ms cubic-bezier(0.2, 0.8, 0.2, 1)`).
- Full above-the-fold fit on Layer 01 at both `1366×768` and `1920×1080`.
- Zero external AI/LLM wording; strictly scientific pharmacokinetics terminology (*well-stirred model*, physiological scaling, sensitivity analysis).
