# AVENTURIO 2.0 — Release checklist

## Product scope
- [x] Four age groups (3–4, 5–6, 7–10, 11–12) and Romanian/English content.
- [x] Learning, games, adventure missions, interactive stories and creative workshop.
- [x] Multiple child profiles and per-profile local progress.
- [x] Parent PIN gate, screen-time limit and progress report.
- [x] Local family backup/restore with PIN credentials excluded.
- [x] Offline PWA shell, offline learning progress and offline creative-project recovery.
- [x] Responsive and accessible-control checks across the main routes.

## Privacy and safety
- [x] No accounts, cloud sync, public chat or advertising in this release.
- [x] Local PIN and unencrypted backup limitations documented.
- [x] Local imported data and drawing storage validated and bounded.
- [x] No public deployment from the development branch.

## Technical release gates
- [x] Dependency audit and production dependency audit in CI.
- [x] TypeScript typecheck.
- [x] Unit tests.
- [x] Production build and PWA manifest/service-worker verification.
- [x] Playwright Chromium end-to-end tests.
- [x] Cross-module responsive and accessible-name acceptance.

## Final publication
- [ ] Merge the final release PR into `main` with commit message `AVENTURIO RELEASE 2.0`.
- [ ] Wait for the release workflow's audits, tests, build and PWA verification.
- [ ] Confirm GitHub Pages deployment succeeds.
- [ ] Verify https://mih4ipop4-bot.github.io/Aventurio-web/ serves the final release.
- [ ] Verify the PWA can be installed and reopened offline on a supported device.
