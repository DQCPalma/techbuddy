# TechBuddy — Development Checkpoint

- **Active development branch:** `dev/e2e-and-polish` (synchronized with `origin/dev/e2e-and-polish`)
- **Base branch:** `main` (preserved unchanged at `fccf744`; not merged without explicit authorization)

## Completed features
- **Official app branding (`aba691b`, `b604c32`):** All 13 modules and simulations use official SVG logos in `public/logos/` via `<AppLogo />` (including WhatsApp, Zoom, Spotify, and Netflix in Microsoft Store; zero emoji substitutes).
- **High-fidelity simulations across all 13 modules / 130 scenarios (`4388aa1`, `24556e2`, `cafb831`, `fccf744`, `3efab3d`):**
  - Real gestures (left-click, right-click context menus, double-click, long-press, drag-and-drop, keyboard shortcuts, `Enter` confirmations).
  - Help-only highlight ring (nothing highlighted by default; activates on "Preciso de ajuda" or after 2 mistakes).
  - Fixed engine click-after-key bug in `components/techbuddy/sim/sim-player.tsx` and printer copies UX in `components/techbuddy/sim/ui/word-print.tsx`.
  - Light theme enforced across all desktop/web simulations per `docs/SIMULATIONS.md`.
- **Official help links (`cafb831`, `fccf744`):** 130/130 scenarios include verified official pt-PT documentation links under «Tenho dúvidas: ver como se faz».
- **`/perguntas` & `/api/help` (`cafb831`, `3efab3d`, `b604c32`):**
  - Instant search across lessons, training scenarios, and glossary with direct navigation.
  - Provider-configurable streaming AI backend (`OPENAI_API_KEY`, `OPENAI_MODEL`, `OPENAI_BASE_URL`), per-IP rate limiting, input validation, and resilient SSE parsing.
- **Automated E2E test suite (`scripts/sim-e2e/`):**
  - `explorer.test.mjs` (17/17)
  - `office-outlook.test.mjs` (11/11)
  - `web-apps.test.mjs` (10/10)
  - `social-store-security.test.mjs` (12/12)
  - `perguntas.test.mjs` (6/6)
  - `quality-and-progress.test.mjs` (11/11 — onboarding, progress persistence, error recovery, asset loading, Glossário, mobile 390px responsiveness)
  - Unified runner: `npm run test:e2e` (`scripts/sim-e2e/run-all.mjs`)

## Known external blockers
1. **Live AI responses:** Requires `OPENAI_API_KEY` in `.env.local` (and Vercel project env vars) to run live OpenAI calls.
2. **Pull Request creation / Vercel Preview:** `gh` and `vercel` CLIs are not installed locally; PR can be opened in one click via `https://github.com/DQCPalma/techbuddy/pull/new/dev/e2e-and-polish`.
3. **Production merge & deploy:** Awaiting explicit user authorization to merge `dev/e2e-and-polish` into `main` and deploy.

## Next exact action
Review and merge the Pull Request from `dev/e2e-and-polish` into `main`, then configure `OPENAI_API_KEY` in `.env.local` / Vercel to enable live AI answers in `/perguntas`.
