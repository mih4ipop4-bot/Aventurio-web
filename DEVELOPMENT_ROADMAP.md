# AVENTURIO — Development Roadmap

## Project
- Repository: https://github.com/mih4ipop4-bot/Aventurio-web
- Active branch: aventurio-development
- Stable branch: main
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
- Vitest + Testing Library; Playwright planned for end-to-end coverage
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
- [x] Stage 1 — initialize repository, development branch, project structure, dependencies, PWA/CI configuration and starter UI.
- [x] Stage 1 verification — GitHub Actions passed dependency installation, TypeScript typecheck, unit tests and production build on the final Stage 1 commit (see CI run linked in the project status).
- [ ] Stage 2 — modular foundation, routing, application state, data models and local persistence.
- [ ] Stage 3 — Aventurio world, character system and reusable visual components.
- [ ] Stage 4 — shared activity/game engine.
- [ ] Stage 5 — age-adapted educational activities and validated tracing interactions.
- [ ] Stage 6 — child profiles, progress, rewards and parent area.
- [ ] Stage 7 — offline hardening, accessibility, performance and device testing.
- [ ] Stage 8 — release preparation and final verification.

## Stage 1 work log
- Repository confirmed empty before initialization.
- Initial README commit created on main because GitHub requires a first commit before a new branch can be created in an empty repository.
- aventurio-development created from that initial commit.
- Implementation files are being added only to aventurio-development.
- CI workflow runs dependency installation, typecheck, unit tests and production build.

## Product and safety constraints
- No public child-to-child chat or unmoderated communication.
- No advertising in the initial release.
- Do not collect unnecessary personal data.
- Parent controls must not be represented as secure authentication unless backed by appropriate security.
- Offline use is a core requirement; cloud sync is optional and separately designed.
- Letter tracing must validate path progress; arbitrary swipes must not complete an exercise.

## Change control
- Do not start Stage 2 until the user explicitly approves it.
- Update this roadmap after each approved stage and record test/CI evidence.
