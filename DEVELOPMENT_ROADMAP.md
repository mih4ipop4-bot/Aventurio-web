# AVENTURIO — Development Roadmap

## Project
- Repository: https://github.com/mih4ipop4-bot/Aventurio-web
- Stable / integrated branch: main
- Development branch: aventurio-development
- Approved architecture: AVENTURIO v1.0
- Audience: children aged 3–12; Romanian and English.
- Product direction: responsive, offline-first PWA; privacy and child safety by design.

## Technical baseline
- React + TypeScript + Vite
- Tailwind CSS v4
- React Router
- Zustand for client state
- Dexie / IndexedDB for local-first data
- Zod for data validation
- i18next / react-i18next for localization
- vite-plugin-pwa
- Vitest + Testing Library + Playwright
- GitHub Actions with Node.js 22

## Product areas
1. Aventurio world / home
2. Games: memory, logic, quizzes
3. Learning: letters, numbers, reading and vocabulary
4. Creative workshop: drawing and creation
5. Interactive stories
6. Faith and values content for children
7. Child profiles, progress and rewards
8. Parent area and safety controls

## Stages
- [x] Stages 1–33 — project foundation, learning curriculum, PWA, accessibility and automated browser verification.
- [ ] Stage 34 — age-adaptive bilingual science and geography discovery, offline completion tracking and responsive learning cards.

## Audit — 2026-12-30
- Confirmed stable branch `main` at `2ddb713546bcae94f7012ed6fda7f53284811488`.
- Confirmed the Stage 33 public-release code is integrated into `main`; no open pull requests were present at audit time.
- Found `aventurio-development` had diverged from `main`: it contained the pre-squash Stage 33 commit and lacked the eight commits represented by the stable branch history.
- Confirmed the development branch had no independent feature work beyond the already-integrated Stage 33 diff. Reset it to the exact `main` commit before starting Stage 34, preserving the stable branch.
- Reviewed the learning hub, current age-adaptive reading/math activities, IndexedDB progress repository, test coverage and PWA/CI setup.
- Audit opportunity: add dedicated science and geography activities to broaden learning beyond reading and mathematics.

## Stage 34 work log
- Added 24 original bilingual discovery questions: three science and three geography questions for each age band (3–4, 5–6, 7–10 and 11–12).
- Topics progress from plants, animals, water and local places to ecosystems, experiments, climate, latitude and environmental change.
- Added age-specific subject switching, immediate answer feedback, explanations, score tracking and replay.
- Completed subject runs are saved per active child profile in the existing offline IndexedDB progress repository.
- Integrated discovery cards into the learning hub and retained the selected age filter across curriculum, reading/math practice and discovery.
- Added automated coverage for all four age tracks, bilingual data integrity, subject switching, scoring, feedback, replay and English localization.
- Responsive layout reuses the established mobile-friendly learning card system.
