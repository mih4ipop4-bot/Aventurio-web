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
- [x] Stage 1 — initialize repository, development branch, project structure, dependencies, PWA/CI configuration and starter UI.
- [x] Stage 1 verification — GitHub Actions passed dependency installation, TypeScript typecheck, unit tests and production build on the final Stage 1 commit (see CI run linked in the project status).
- [x] Stage 2 — modular foundation, routing, application state, validated data models, IndexedDB schema/repositories and Romanian/English localization scaffold.
- [x] Stage 3 — Aventurio world, character system and reusable visual components.
- [x] Stage 4 — shared activity/game engine.
- [x] Stage 5 — age-adapted educational activities and validated tracing interactions.
- [x] Stage 6 — child profiles, progress, rewards and parent area.
- [x] Stage 7 — offline foundation, accessibility and performance baseline (automated verification; real-device acceptance remains pending).
- [x] Stage 8 — initial release-candidate documentation and CI baseline; public deployment awaits hosting configuration.
- [x] Stage 9 — expanded age-aware learning library and tracing lessons.
- [x] Stage 10 — parent PIN gate, local settings and profile security wording.
- [x] Stage 11 — full Romanian/English localization across child and parent modules.
- [x] Stage 12 — expanded games library and configurable offline sound feedback.
- [x] Stage 13 — persistent adventure/story progress per child profile.
- [x] Stage 14 — parent-configurable daily screen-time enforcement and final PWA checks.
- [x] Stage 15 — complete Romanian alphabet (including Ă, Â, Î, Ș, Ț), multi-stroke tracing and digits 0–9.
- [x] Stage 16 — activate GitHub Pages and publish the approved initial public release.
- [x] Stage 17 — optional device voice narration and parent voice preference.
- [x] Stage 18 — arithmetic and reading comprehension expansion.
- [x] Stage 19 — PWA deployment-path hardening, service-worker manifest verification and vendor bundle splitting.
- [x] Stage 20 — GitHub Actions runtime maintenance and CI re-verification.
- [x] Stage 21 — integrate approved release candidate into `main` and verify the stable branch.
- [x] Stage 22 — AVENTURIO 2.0 curriculum engine: four age tracks, scored challenges, sequential unlocks and per-child offline progress.
- [x] Stage 23 — multi-format curriculum activities: multiple choice, true/false reasoning and ordered-step tasks; display all age paths when no age filter is selected.
- [x] Stage 24 — expand the curriculum to eight levels per age group, with additional age-appropriate language, mathematics, science, geography, reasoning and life-skills challenges.
- [x] Stage 25 — add interactive pair-matching challenges with shuffled options, retry on incorrect pairs and score only after all pairs are correctly matched.
- [x] Stage 26 — add bilingual word-building challenges with shuffled letter tiles, editable attempts and exact-answer scoring.
- [x] Stage 27 — add practical numeric-response challenges with age-adapted arithmetic, input validation and retryable feedback.
- [x] Stage 28 — extend practical problem-solving across the remaining 28 levels, with age-appropriate real-life arithmetic and reasoning tasks.
- [x] Stage 29 — add age-adapted ordered-process challenges throughout the remaining levels to deepen sequencing and procedural reasoning.
- [x] Stage 30 — add interactive pair-matching challenges across the remaining levels, completing matching coverage in all 32 levels.
- [x] Stage 31 — add browser-level end-to-end smoke tests for navigation, curriculum interactions and offline reload.
- [x] Stage 32 — verify curriculum layout and interaction at phone and tablet viewport sizes.
- [x] Stage 33 — add age-adaptive bilingual reading comprehension and practical mathematics for all four age bands, with explanations, scoring, progress persistence and mobile-friendly controls.
- [x] Stage 34 — add age-adaptive bilingual science and geography discovery, offline completion tracking and responsive learning cards.
- [x] Stage 35 — add guided, age-adaptive creative missions with bilingual briefs, step-by-step prompts and per-child offline completion tracking.
- [x] Stage 36 — add branching bilingual interactive story adventures with meaningful choices, consequences, narration and per-child progress.
- [x] Stage 37 — integrate the existing logic quiz into the main game library and verify navigation, answer feedback and localization.
- [x] Stage 38 — replace manual adventure checklists with age-adaptive interactive missions, answer feedback and per-child offline progress.
- [x] Stage 39 — improve the parent progress report with readable activity names, categories, dates and score-based star rewards.
- [x] Stage 40 — extend Playwright accessibility coverage for keyboard navigation, skip-to-content and keyboard-operated game interactions.
- [x] Stage 41 — verify the adventure module and parent profile dashboard at phone and tablet viewports.
- [x] Stage 42 — add validated offline family backup and restore for profiles, progress and settings, excluding parent PIN credentials.
- [x] Stage 43 — add browser-level backup export/restore round-trip coverage, including PIN exclusion and preservation.
- [x] Stage 44 — verify offline activity completion, persistence after reload and progress isolation between multiple child profiles.
- [x] Stage 45 — require explicit parent confirmation before deleting a child profile and its associated progress.
- [x] Stage 46 — complete keyboard focus management for the profile-deletion confirmation dialog.
- [x] Stage 47 — harden daily screen-time enforcement and verify background, unlimited and live-setting-change behavior.
- [x] Stage 48 — make the daily screen-time alert keyboard-accessible with initial focus, focus containment and Escape protection.
- [x] Stage 49 — synchronize daily screen-time usage across open tabs and immediately enforce the limit in every tab.
- [x] Stage 50 — elect a single active tab to account for screen time, preventing duplicate counting across simultaneous tabs.
- [x] Stage 51 — recover screen-time state after tab suspension, page restoration and local-day rollover.
- [x] Stage 52 — release screen-time leadership when a tab becomes inactive or closes, allowing immediate takeover.
- [x] Stage 53 — expand the games library with a bilingual word-and-category detective challenge.
- [x] Stage 54 — expand interactive stories with science, nature and environmental responsibility themes.
- [x] Stage 55 — add locally saved, named creative projects with reopen and delete controls.
- [x] Stage 56 — adapt Word Detective challenge length and difficulty to the active child's age group.
- [x] Stage 57 — add parent progress filtering by learning area, with localized category labels.
- [x] Stage 58 — complete responsive acceptance for expanded games and creative studio on phone, tablet and desktop.
- [x] Stage 59 — audit privacy, security boundaries and imported local data integrity.
- [x] Stage 60 — validate and bound locally saved creative projects, including malformed browser storage.
- [x] Stage 61 — verify creative-project persistence after offline PWA reload on a mobile viewport.
- [x] Stage 62 — run a cross-module accessibility and responsive acceptance sweep before release.
- [x] Stage 63 — prepare and publish the AVENTURIO 2.0 final release after all release checks pass.
## Stage 22 work log
- Added four age-specific curriculum tracks (ages 3–4, 5–6, 7–10 and 11–12), each with four themed levels and three core scored questions per level.
- Added a reusable curriculum path to the learning hub with challenge feedback, explanations, score threshold, stars and sequential level unlocking.
- Successful levels are saved per child profile in the existing IndexedDB progress repository; without a profile, the current session can still be explored.
- Added optional spoken prompts and sound feedback.
- GitHub Actions run `52765380940` passed dependency audits, TypeScript typecheck, all unit tests, production build and PWA verification.

## Stage 23 work log
- Added distinct true/false reasoning challenges and ordered-step tasks to each age track.
- Ordered-step tasks require the learner to select all items in the correct sequence; scoring is awarded only for the complete correct order.
- Added automated coverage for the presence and structure of both activity formats, sequence scoring, and visibility of all four age-specific paths when the age filter is set to all.
- Made the passing threshold proportional to challenge length (at least two-thirds correct) and show the exact number of correct answers required.
- GitHub Actions run `52768326741` passed dependency audits, TypeScript typecheck, all unit tests, production build and PWA verification.

## Public release update
- GitHub Pages was configured and the user confirmed the public site is available at https://mih4ipop4-bot.github.io/Aventurio-web/.

## Stage 21 work log
- Merged pull request #1 into `main` using a merge commit; merge SHA `46d91e017f4bbda7e30bf69c647b36a1dfbf9907`.
- Stable-branch CI run #314 passed dependency installation, dependency audits, TypeScript typecheck, unit tests, production build and PWA manifest/service-worker verification.
- The first automatic Pages attempt exposed a missing npm lockfile/cache assumption. Updated the Pages workflow to avoid lockfile-based npm caching and made public deployment manual-only.
- GitHub Pages settings and the manual release dispatch remain external launch steps; no public deployment has been triggered.

## Stage 20 work log
- Updated checkout and setup-node actions to maintained v5 releases, removing the Node.js 20 deprecation warning from CI.
- GitHub Actions run #308 passed dependency installation, dependency audits, TypeScript typecheck, all unit tests, production build and PWA verification.

## Stage 19 work log
- Corrected the maskable PWA icon path so both icons respect the GitHub Pages project base path.
- Added `npm run verify:pwa` to validate the generated manifest, start URL, scope, icon paths, maskable icon and production service worker.
- Added the same verification to CI and the stable-branch deployment workflow.
- Split React, router, i18n, storage and data dependencies into vendor chunks; the main application chunk is now about 39 KB and no chunk-size warning remains.
- GitHub Actions run #303 passed typecheck, unit tests, production build and PWA manifest/service-worker verification.

## Stage 18 work log
- Added six guided addition/subtraction questions with per-profile completion scores.
- Added three short reading-comprehension passages in Romanian and English, with multiple-choice questions and optional device narration.
- Integrated both activities into the learning hub and added automated interaction tests, including final-question handling.
- GitHub Actions PR run #285 passed dependency installation, dependency audits, TypeScript typecheck, all unit tests and production build.

## Stage 17 work log
- Added optional read-aloud controls to stories, the faith-corner prayer and vocabulary cards.
- Uses the device's speech synthesis voices in Romanian or English, with a parent-controlled on/off preference and graceful fallback when unavailable.
- Documented that offline voice availability depends on the device's installed speech engine.
- GitHub Actions PR run #285 passed dependency installation, dependency audits, TypeScript typecheck, all unit tests and production build.

## Stage 16 work log
- Added a GitHub Pages deployment workflow restricted to manual dispatch on `main`.
- Prepared Vite base-path, router basename, PWA manifest scope/start URL and favicon paths for the repository project URL.
- Added DEPLOYMENT.md with the one-time Pages setting and launch procedure.
- Public deployment remains intentionally gated: GitHub Pages source must be set to GitHub Actions and the workflow must be manually started after release approval.

## Stage 15 work log
- Expanded guided writing from a small starter set to all 31 Romanian letters, including all five diacritic letters, and digits 0–9.
- Added multi-stroke tracing so diacritics and complex letters require separate, ordered strokes rather than a single arbitrary swipe.
- Added age-group availability: simpler letters and numbers for early learners, full alphabet for primary and older learners.
- Added tests for alphabet completeness, digit coverage and multi-stroke diacritic structure.
- GitHub Actions run #236 passed dependency installation, dependency audits, TypeScript typecheck, all unit tests and production build.

## Stage 9 work log
- Expanded the learning hub with age-group filters for 3–4, 5–6, 7–10 and 11–12 years.
- Added selectable guided tracing lessons for letters L, I, T, V, Z and M plus digits 1, 2, 5 and 7; each tracing exercise validates ordered path coverage and rejects off-path jumps.
- Expanded counting practice to quantities 1–10.
- Added Romanian–English vocabulary cards with hints and a logic/observation quiz.
- Connected completed tracing, counting and logic activities to the selected local child profile.
- Added automated tests for age-group lesson availability, vocabulary content and learning route interactions.
- GitHub Actions run #236 passed dependency installation, dependency audits, TypeScript typecheck, all unit tests and production build.

## Stage 14 work log
- Added a parent-configurable daily usage limit (15–120 minutes or unlimited).
- Added a local usage tracker that counts only while the child-facing app is visible and pauses while parents manage settings.
- Added a blocking time-limit notice with a route back to the PIN-protected parent area.
- Added automated tests for reaching the limit and preserving parent access.
- GitHub Actions run #236 passed dependency installation, dependency audits, TypeScript typecheck, all unit tests and production build.

## Stage 13 work log
- Adventure mission completion is now persisted per child profile in IndexedDB and can be undone.
- Completing the interactive seed story is recorded in the selected child’s local progress.
- Added repository support and tests for removing an activity completion.
- GitHub Actions run #236 passed dependency installation, dependency audits, TypeScript typecheck, all unit tests and production build.

## Stage 12 work log
- Added a second playable game: pattern recognition, with a five-question completion reward.
- Added a game library selector for memory matching and pattern recognition.
- Shuffled memory cards on each new game.
- Added short optional offline sound feedback for correct answers and activity completion; parent preference controls it.
- GitHub Actions run #236 passed dependency installation, dependency audits, TypeScript typecheck, all unit tests and production build.

## Stage 11 work log
- Expanded Romanian and English translations across the home page, navigation, characters, learning, games, adventure, drawing, stories, faith corner and parent dashboard.
- Language selection is restored from local preferences on app startup.
- GitHub Actions run #236 passed dependency installation, dependency audits, TypeScript typecheck, all unit tests and production build.

## Stage 10 work log
- Added a first-use PIN setup and PIN verification for the parent area using PBKDF2 with a random salt.
- Added local parent-area lock/reset controls and persisted reduced-motion and sound preferences.
- Documented that the PIN is a casual-access barrier, not encryption of profile/progress data or device-level security.
- GitHub Actions run #236 passed dependency installation, dependency audits, TypeScript typecheck, all unit tests and production build.

## Stage 8 work log
- Added interactive exploration missions with completion tracking.
- Added a touch-friendly drawing studio with color/brush controls, undo, clear and SVG export.
- Added a branching interactive story with choices and replay.
- Added a child-friendly faith and values area with an original short prayer and practical values.
- Replaced the remaining placeholder routes with functional modules and expanded route tests.
- Added privacy and security documentation plus crawler guidance.
- Added a production dependency audit step to GitHub Actions; initial release candidate passed the high-severity audit and production-only audit.

## Stage 7 work log
- Added dedicated SVG app and favicon assets and connected them to the PWA manifest.
- Configured Workbox precaching for application assets, navigation fallback to the app shell and outdated cache cleanup.
- Added online/offline awareness for users, with a clear local-data availability message.
- Added route-level lazy loading for the game, learning hub and parent dashboard.
- Added a keyboard skip link, visible focus styles and accessible language-selector grouping.
- Added tests for offline-state announcement and adapted route tests for lazy-loaded screens.
- GitHub Actions run #80 passed dependency installation, TypeScript typecheck, unit tests and production build.

## Stage 6 work log
- Added local progress repository with per-profile completion records and scores.
- Added a family dashboard to create, edit and delete child profiles with age and avatar, select an active profile and remove profiles with their stored progress.
- Connected completed memory games to the active child's local progress record.
- Added IndexedDB test support and a persistence test isolating progress by child profile.
- Added clear privacy wording: profile data stays on this device and the parent area is not represented as secure authentication.
- GitHub Actions run #67 passed dependency installation, TypeScript typecheck, all unit tests and production build.

## Stage 5 work log
- Added a guided letter L tracing activity with pointer tracking and visible path progress.
- Added geometric validation: touch points must stay near the ordered guide, progress cannot move backwards, and a single jump cannot skip to the endpoint.
- Added automated tests for on-path points, off-path swipes, endpoint skipping and ordered completion.
- Added an interactive counting exercise with feedback and rotating question counts.
- Integrated the learning hub into the Învățare route and added responsive/mobile touch styling.
- GitHub Actions run #49 passed dependency installation, TypeScript typecheck, unit tests and production build for the learning hub integration.
- GitHub Actions run #67 passed dependency installation, TypeScript typecheck, all tracing tests and production build, including the required start-point guard.

## Stage 4 work log
- Added typed activity definitions and reusable memory-pair deck generation.
- Added age-range eligibility helper and matching-pair validation.
- Added a playable six-pair memory game with move count, match feedback and restart control.
- GitHub Actions run #39 passed dependency installation, TypeScript typecheck, unit tests and production build.
- Integrated the game into the Games route and added responsive/reduced-motion styling.
- Added unit tests for pair generation, match validation and age-range eligibility.
- Stage 4 GitHub Actions run #39 passed: dependency installation, TypeScript typecheck, unit tests and production build.

## Stage 3 work log
- Added structured character data for David (6), Liana (7) and Gabriel (3).
- Added reusable CharacterCard, WorldCard and SectionHeading components.
- Integrated the character team into the home page and improved responsive character layouts.
- Added tests for the three characters and their home-page presentation.
- Stage 3 GitHub Actions run #33 passed: dependency installation, TypeScript typecheck, unit tests and production build.

## Stage 2 work log
- Added route handling for the six child-facing areas, parent area and not-found route.
- Added shared application shell, responsive navigation and Romanian/English language switch.
- Added Zod schemas for child profiles, activity progress and app settings.
- Added Dexie IndexedDB database schema and local repositories for profiles/settings.
- Added Zustand application state for active profile and language.
- Added application foundation tests for home navigation and parent route.
- Stage 2 GitHub Actions run #23 passed: dependency installation, TypeScript typecheck, unit tests and production build (commit `2987a07221cb8282613b11fd45051bf66c3c9fc2`).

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

## Follow-up work before broad public launch
- Broaden advanced reading, vocabulary and mathematics content beyond the current starter library, with more varied age-specific exercises.
- Add more story branches, games, creative prompts and faith content.
- Verify daily screen-time behavior, parent PIN setup/recovery and local profile persistence on real Android and desktop devices.
- Execute [ACCEPTANCE_CHECKLIST.md](./ACCEPTANCE_CHECKLIST.md) on real Android and desktop devices, including offline reload and IndexedDB persistence.
- In GitHub repository Settings → Pages, select GitHub Actions as the publishing source; then review and approve integrating aventurio-development into main to trigger deployment.

## Change control
- The user authorized continued staged development through completion on 2026-12-30; continue one stage at a time on `aventurio-development`.
- Update this roadmap after each approved stage and record test/CI evidence.


## Stage 24 work log
- Added four new themed levels to each age track, expanding the curriculum from 16 to 32 levels.
- Added 48 additional bilingual questions, bringing the total to 104 challenges including the interactive tasks in the first level of each age group.
- New content covers emotions, routines, habitats, phonics, time, grammar, fractions, the water cycle, maps, proportions, physics and digital safety.
- Automated tests verify all 32 levels and all 104 bilingual challenge records.
- GitHub Actions run `52769122224` passed dependency audits, TypeScript typecheck, all unit tests, production build and PWA verification.


## Stage 25 work log
- Added one pair-matching activity to the first level of each age track, with three pairs per activity and shuffled right-hand choices.
- Wrong pair selections do not increase the score; the child can retry until every pair is matched correctly.
- Added touch-friendly two-column layout and responsive styling.
- Added automated tests for all four matching datasets, shuffled pair order, retry behavior and full-completion scoring.
- GitHub Actions run `52770052691` passed dependency audits, TypeScript typecheck, all unit tests, production build and PWA verification.


## Stage 26 work log
- Added one word-building challenge to the first level of each age track, with shuffled letter tiles and distinct Romanian and English target words.
- Children select letter tiles in sequence, can clear and retry incorrect arrangements, and earn the point only after the exact word is formed.
- Added responsive, touch-friendly letter-tile and answer-slot styling.
- Added automated checks for all four bilingual word datasets, letter completeness, incorrect-order retry and successful scoring.
- Corrected the Romanian science term to GRAVITAȚIE.
- GitHub Actions run `52772080135` passed dependency audits, TypeScript typecheck, all unit tests, production build and PWA verification; final terminology and roadmap verification passed in run `52772274650`.


## Stage 27 work log
- Added one practical numeric-response task to the first level of each age track: simple addition, addition of quantities, multiplication and percentage discount.
- Added a number-entry field with keyboard Enter support, answer validation, retry feedback and score only after a correct response.
- Added responsive styling and automated coverage for all four answer datasets, incorrect-answer retry and correct scoring.
- GitHub Actions run `52772675893` passed dependency audits, TypeScript typecheck, all unit tests, production build and PWA verification.

## Stage 27 verification
- GitHub Actions run `52772675893` passed dependency audits, TypeScript typecheck, all unit tests, production build and PWA manifest/deployment-path verification.


## Stage 28 work log
- Extended practical arithmetic and reasoning to every one of the 32 curriculum levels, adding 28 age-appropriate numeric-response challenges.
- Early learners practise counting, simple addition, patterns and everyday quantities.
- Preschool learners practise syllables, addition, subtraction, time and basic science.
- Primary learners practise fractions, multiplication, measurement, map scale and everyday calculations.
- Older learners practise proportions, percentages, average speed, number patterns and binary conversion.
- Added automated coverage requiring at least one numeric problem in every level and updated the total challenge count to 144.
- GitHub Actions run `52773120406` passed dependency audits, TypeScript typecheck, all unit tests, production build and PWA verification.

## Stage 28 verification
- GitHub Actions run `52773120406` passed dependency audits, TypeScript typecheck, all unit tests, production build and PWA manifest/deployment-path verification.


## Stage 29 work log
- Added 28 additional ordered-process activities so every one of the 32 levels now includes both a practical numeric problem and a procedural reasoning challenge.
- Activities cover everyday routines, emotion regulation, plant and animal life cycles, number patterns, reading strategies, arithmetic methods, the water cycle, map use, grammar, experiments, binary conversion, proportions, argument construction, average speed and online information checking.
- Each sequence uses a complete set of selectable steps and awards credit only for the full correct order.
- Added automated coverage for sequence completeness and answer-index validity in every level; updated the curriculum total to 173 challenge records.
- GitHub Actions run `52774059941` passed dependency audits, TypeScript typecheck, all unit tests, production build and PWA verification.

## Stage 29 verification
- GitHub Actions run `52774059941` passed dependency audits, TypeScript typecheck, all unit tests, production build and PWA manifest/deployment-path verification.


## Stage 29 verification
- GitHub Actions run `52774059941` passed dependency audits, TypeScript typecheck, all unit tests, production build and PWA manifest/deployment-path verification.

## Stage 30 work log
- Added 28 additional bilingual pair-matching activities, one to each level that did not already have one.
- Every level now includes a matching challenge with three semantic pairs, shuffled right-column order, retryable wrong choices and scoring only after all pairs are correctly matched.
- Topics include shapes, counting, habitats, letter cases, emotions, routines, syllables, punctuation, arithmetic, states of matter, geography, fractions, organs, scientific reasoning, online safety, physics and source checking.
- Added automated coverage for all 32 levels, both languages, complete pair data and valid shuffled order. Total curriculum records: 201.
- GitHub Actions run `52774689023` identified and helped correct the missing level mapping and unit-test discovery overlap; final verification is pending.


## Stage 31 work log
- Added Playwright with a Chromium browser project and a production-preview web server configured for the GitHub Pages base path.
- Added browser-level coverage for completing a full early-age mission across choice, true/false, ordered steps, matching, word building and numeric response.
- Added an English-language navigation smoke test.
- Added a PWA service-worker test that reloads the app after installation while offline and verifies the cached home shell remains available.
- Added Playwright browser installation and E2E execution to GitHub Actions after the production build and PWA checks.
- GitHub Actions run `52775830559` passed dependency audits, TypeScript, unit tests, production build, PWA verification and all Playwright browser tests.

## Stage 30–31 verification
- GitHub Actions run `52775830559` passed all checks, including dependency audits, TypeScript typecheck, unit tests, production build, PWA manifest/service-worker verification, Chromium installation and all Playwright E2E tests.


## Stage 32 work log
- Added Playwright coverage at a 390×844 phone viewport and a 768×1024 tablet viewport.
- The test verifies the curriculum heading and start action remain visible and checks that the document does not overflow horizontally.
- GitHub Actions run `52776239164` passed dependency audits, TypeScript, unit tests, production build, PWA verification, Chromium installation and all Playwright tests.

## Stage 32 verification
- GitHub Actions run `52776239164` passed all CI and browser-level checks, including the phone and tablet viewport tests.


## Stage 33 work log
- Added a dedicated age-adaptive practice module for reading comprehension and practical mathematics.
- Added three bilingual reading and three bilingual mathematics challenges for each age band (3–4, 5–6, 7–10 and 11–12): 24 new structured exercises in total.
- Reading tasks progress from simple sentence understanding to inference, evidence evaluation and source credibility; mathematics progresses from counting and basic operations to fractions, percentages, averages and speed.
- Added Romanian/English prompts, answer choices and explanations, immediate feedback, score tracking, replay and per-profile offline completion records.
- Integrated the practice cards into the learning hub and added responsive layouts plus automated coverage for all age tracks, language switching and a complete exercise run.
- GitHub Actions run `52779463289` passed dependency audits, TypeScript typecheck, unit tests, production build, PWA verification, Playwright browser tests and responsive checks.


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
- Added age-specific subject switching, immediate answer feedback, explanations, score tracking and replay. Correct-answer positions vary between questions.
- Completed subject runs are saved per active child profile in the existing offline IndexedDB progress repository.
- Integrated discovery cards into the learning hub and retained the selected age filter across curriculum, reading/math practice and discovery.
- Added automated coverage for all four age tracks, bilingual data integrity, subject switching, scoring, feedback, replay, per-child persistence and learning-hub integration.
- Responsive layout reuses the established mobile-friendly learning card system.
- CI run 52783037387 caught a formatting error in the new learning-hub integration test; corrected in commit 0562c8473a88b21aa762841d70799f0213f2d900. Re-verification is running in CI run 52783217153.


## Audit and Stage 35 work log — 2026-12-30
- Re-audited `main`, `aventurio-development`, open pull requests, the creative studio, local progress repository and current test setup.
- Confirmed Stage 34 was merged and deployed on `main`; no open pull requests existed.
- The development branch retained the original Stage 34 feature commits after its squash merge. Confirmed its only net changes were already present in `main`, then synchronized it to the exact stable commit `50382b1a015db141a8f281668217149cfa288208` before starting new work.
- Stage 35 adds 12 original bilingual guided creative missions: three each for ages 3–4, 5–6, 7–10 and 11–12.
- Mission briefs include a clear creative goal, suggested materials and three ordered steps; examples include a garden collage, shape animal, adventure map, comic strip, environmental poster, infographic and storyboard.
- Integrated the guided mission selector into the existing drawing studio without removing free drawing, colour selection, undo, clear or SVG export.
- Completed missions are saved to the active child profile through the existing offline IndexedDB progress repository. Without a profile, completion remains session-only and is clearly labelled.
- Added automated coverage for all age tracks, bilingual content, age switching, completion persistence and English localization. CI verification is pending.


## Stage 36 work log — interactive story choices
- Added a bilingual story-adventure library with three original stories for children: forest animal care, safe map discovery and rainbow science.
- Each story offers two meaningful choices, shows the consequence and explains the value or learning point without shaming the child.
- Added story switching, replay/alternate-choice flow and optional read-aloud support.
- Saves completed story choices per active child profile using the existing offline IndexedDB progress repository.
- Integrated the new library into the existing interactive story page while preserving the original seed story.
- Added automated coverage for bilingual content, story switching, consequence feedback and per-profile persistence.
- Stage 36 CI passed and the approved PR #6 was squash-merged into main as da4986119870046d9c61de2504e5901019b8996c. Public deployment remains deferred until the planned release.


## Stage 37 work log — complete game library
- Integrated the existing logic and observation quiz into the main game selector alongside memory matching and pattern recognition.
- Added a third game option using the established Romanian/English logic title and preserved the existing activity feedback, sound preference and per-profile offline completion behavior.
- Updated the game-library introduction to describe all three activity types.
- Added an automated browser-component test for opening the logic quiz and receiving correct-answer feedback.
- Stage 37 CI passed on commit fd26c2eed4bde191235296ccc54709f470dfa1e3; PR #7 was squash-merged into main as da5753ca38500a7a840e3cc7bf9d1e58b250729f. Public deployment remains deferred until the planned final release.


## Stage 37 verification
- PR #7 CI checks passed on commit fd26c2eed4bde191235296ccc54709f470dfa1e3; the change was squash-merged into main as da5753ca38500a7a840e3cc7bf9d1e58b250729f.
- The development branch was synchronized to the merged main commit. Public deployment remains deferred until the final release.

## Stage 38 work log — age-adaptive adventure missions
- Replaced the three manually toggled adventure checklist items with 12 interactive, bilingual challenges across the four existing age bands.
- Added age filtering from the active child profile; without a selected profile, all age tracks remain explorable.
- Added multiple-choice answers, immediate retry feedback, short explanations, completion state and per-child IndexedDB persistence.
- Added automated coverage for age filtering, correct/incorrect answers, profile-specific persistence and progress restoration.
- Initial CI runs identified an unused binding and two overly strict title-role assertions; both were corrected in follow-up commits.
- Final PR verification run #52802267828 passed dependency audits, TypeScript, unit tests, production build, PWA checks and Playwright browser tests.
- PR #8 was squash-merged into main as 598bb4c420987d4a0fc2eafb54924ff91eac45fc. Stable-branch CI runs #52802511527 and #52802523985 passed. Public deployment remains deferred.


## Stage 39 work log — parent progress report
- Replaces raw internal activity identifiers in the parent dashboard with friendly Romanian/English labels and learning-area categories.
- Adds localized completion dates to recent activity entries.
- Calculates one to three stars from each completed activity score instead of equating every completion with one star.
- Adds unit tests for label coverage, category mapping, star thresholds and safe date formatting.
- PR #14 was squash-merged into main as 05e35d47ae90223eb86258dbbdb1db80031bad5e after successful CI rerun #52807703676. Follow-up E2E stabilization commit was verified by CI run #52808081409. Final public deployment remains deferred.


## Stage 40 work log — keyboard accessibility
- Added Playwright coverage proving the skip-to-content link is the first keyboard stop and transfers focus to the main content.
- Added keyboard-only activation coverage for the game-library logic selector and a quiz answer, including accessible live feedback.
- Keeps the tests in the existing Chromium end-to-end CI workflow; no runtime dependencies added.
- CI runs #52803581617 and #52803603929 passed dependency audits, TypeScript, unit tests, production build, PWA verification and all Playwright tests. PR #10 was squash-merged into main as 3cf809df689438f278adea2c80fa15a61737bb18. Final public deployment remains deferred.


## Stage 41 work log — mobile and tablet acceptance
- Added Playwright checks for the interactive adventure challenge at 390×844 phone and 768×1024 tablet viewports, including horizontal-overflow detection.
- Added parent-dashboard checks at the same viewports: first-use PIN setup, child-profile creation and layout overflow detection.
- Uses the existing Chromium workflow without adding runtime dependencies.
- PR run #52804868271 passed all checks, including Playwright responsive tests. PR #11 was squash-merged into main as 38b87a5be4864ec9c2d692bae0e464681e768598; stable-branch CI runs #52805211203 and #52805225811 passed. Final public deployment remains deferred.


## Stage 42 work log — offline family backup and restore
- Adds a versioned JSON backup format for child profiles, activity progress and family settings.
- Validates backup structure, duplicate identifiers and profile/progress relationships before any database mutation.
- Restores all local tables in one IndexedDB transaction and preserves the current device’s parent PIN; PIN credentials are never exported.
- Adds a 5 MB import limit, a preview of backup contents and explicit replacement action.
- Documents that exported JSON is not encrypted and may contain children’s names, ages and progress.
- PR CI runs #52806281068 and #52806314534 passed dependency audits, TypeScript, unit tests, production build, PWA verification and Playwright. PR #12 was squash-merged into main as 6463f6cf6770e9fb698c619fc6ba3fc76cb864f6. Final public deployment remains deferred.


## Stage 43 work log — backup round-trip acceptance
- Added a browser-level test that creates a family profile, downloads a backup and checks the exported JSON excludes parent PIN credentials.
- The test deletes the local profile, imports the saved backup, verifies the profile is restored and confirms the existing local PIN still unlocks the parent area.
- Uses the existing Chromium end-to-end workflow without adding runtime dependencies.
- PR CI runs #52806756910 and #52806780059 passed all checks, including the backup round-trip E2E test. PR #13 was squash-merged into main as d8364224262d0288f8e5c8dab8bce7a74caae67e. Final public deployment remains deferred.


## Stage 44 work log — offline multi-profile progress
- Adds an end-to-end scenario that creates two child profiles, completes an age-matched adventure mission while offline and reloads the PWA.
- Verifies that the completion remains attached to the correct child, the other child has no completion, and the parent report restores the correct activity and score-based stars.
- Uses the existing Chromium workflow without adding runtime dependencies.
- PR #12 was squash-merged as 6463f6cf6770e9fb698c619fc6ba3fc76cb864f6; PR #13 was squash-merged as d8364224262d0288f8e5c8dab8bce7a74caae67e; PR #14 was squash-merged as 05e35d47ae90223eb86258dbbdb1db80031bad5e. The offline progress tests were rerun successfully in #52808081409. Final public deployment remains deferred.


## Stage 45 work log — safe child-profile deletion
- Replaces immediate profile deletion with an accessible confirmation dialog naming the child and explaining that associated progress is also removed from this device.
- Adds explicit keep-profile and delete-profile actions, Escape cancellation, busy-state protection and localized error feedback.
- Preserves transactional deletion of the selected profile and its progress; other children's profiles and progress remain untouched.
- Adds repository coverage proving deletion removes only the chosen profile and its progress.
- Adds Playwright coverage proving cancellation preserves the profile and explicit confirmation removes it.
- The first CI run confirmed the new deletion flow works and exposed an existing backup-restore test that needed to confirm deletion explicitly; the offline progress test was also made deterministic by checking each child's report only after selecting that profile.
- PR #15 passed both CI checks (#52809614183 and #52809625367) and was squash-merged into main as 559ed024f72f49db0949b479f447422aac7226a0. Final public deployment remains deferred.


## Stage 46 work log — keyboard focus management
- Adds a focus trap to the profile-deletion alert dialog so Tab and Shift+Tab cannot move focus behind the modal.
- Keeps Escape as a safe cancellation action while deletion is not in progress.
- Restores focus to the exact delete control that opened the dialog after cancellation.
- Adds Playwright keyboard-only coverage for initial focus, both Tab directions, Escape cancellation and focus restoration.
- PR #16 passed both CI checks (#52810715947 and #52810736498) and was squash-merged into main as f8ded95e011a0e83ca5b7326496ee8328cee63ed. Final public deployment remains deferred.


## Stage 47 work log — daily screen-time enforcement reliability
- Expands automated coverage for hidden-tab pause behavior, unlimited mode and immediate application of parent setting changes.
- Retains the parent-area bypass and daily limit blocking checks.
- PR #17 was squash-merged into main as f04c5a66a9edb701991f2efbd7bdd6f8676e0017. Main CI run #52812718245 passed dependency audits, TypeScript, unit tests, production build, PWA verification and all Playwright browser tests. Final public deployment remains deferred.


## Stage 48 work log — keyboard-accessible daily screen-time alert
- Moves initial keyboard focus to the parent-area link when the daily limit alert appears.
- Keeps Tab and Shift+Tab within the alert's only actionable control and prevents Escape from dismissing the safety block.
- Adds unit and Playwright coverage for focus, keyboard navigation, Escape protection and Enter activation of the parent link.
- PR #18 passed both checks (#52815680850 and #52815689066) and was squash-merged into main as eea4bf81f2f7b4c8dc520cb20e6aaa86110d925f. Main CI run #52819081494 passed dependency audits, TypeScript, unit tests, production build, PWA verification and Playwright. Public deployment remains deferred.

## Stage 49 work log — cross-tab screen-time enforcement
- Listens for same-origin local-storage updates to the current day's usage and immediately updates the guard in every open tab.
- Handles a cross-tab local-storage clear by resetting the in-memory usage counter; ignores keys for other days.
- Removes the storage listener on unmount to avoid stale subscriptions.
- Adds automated coverage simulating another tab reaching the configured daily limit and verifies the alert appears without a reload.
- PR #19 passed both CI checks (#52821896267 and #52821910999) and was squash-merged into main as a541924feb0f70ce871ddaccdbebc03e8516ae06. Main CI run #52822740812 passed the full pipeline. Development branch synchronized to the verified main commit; public deployment remains deferred.


## Stage 50 work log — single-tab screen-time accounting
- Adds a short-lived local-storage leadership lease so only one visible child tab increments the shared daily usage counter.
- Other open tabs continue receiving cross-tab usage updates and enforce the same daily limit without counting duplicate minutes.
- Adds automated coverage with two simultaneous guard instances to verify the shared counter advances once rather than once per tab.
- PR #20 passed both CI checks after correcting the two-tab timing assertion, was squash-merged as 89df72bce960e7db7367b45e4d33e5b99ab2c9a8, and main CI run #52825159846 passed the full pipeline. Development branch synchronized to the verified main commit; public deployment remains deferred.


## Stage 51 work log — screen-time resume and day-boundary recovery
- Reconciles the persisted daily usage counter when a suspended tab becomes visible or a page is restored from the browser back-forward cache.
- Detects a local-day change before acquiring the leadership lease, so the active tab uses the correct day's lease and counter.
- Adds automated coverage proving that a resumed tab immediately enforces usage already persisted during suspension.
- PR #21 passed both CI checks and was squash-merged as 7ae77ad60867f32e7ade349d1fffc2391e0ef60a. Main CI run #52825932581 passed the full pipeline. Development branch synchronized to the verified main commit; public deployment remains deferred.


## Stage 52 work log — leadership handoff on tab inactivity
- Releases the current tab's leadership lease when the document becomes hidden or the page is being unloaded.
- Releases only a lease owned by the current tab, preserving another tab's leadership.
- Adds cleanup on component unmount and automated coverage proving the lease is removed on visibility loss.
- PR #22 passed both CI checks and was squash-merged as 8e11ec2b26cfbdf29acf40b214c32fa7360ed422. Main CI run #52826647308 passed the full pipeline. Development branch synchronized to the verified main commit; public deployment remains deferred.


## Stage 53 work log — bilingual Word Detective game
- Adds six category-discovery rounds with Romanian and English prompts and answer choices.
- Gives immediate feedback, allows retry after an incorrect answer, tracks score and supports replay.
- Records a completed activity for the active child profile after all six challenges are solved.
- Adds automated coverage for game navigation, incorrect-answer retry and correct-answer feedback.
- PR #23 passed both CI checks after correcting a TypeScript unused-binding error and rerunning a flaky unrelated browser test; it was squash-merged as 019c02a17baa2ad3d3ebce43301590abbfebbc6d. Main CI run #52827898282 passed the full pipeline. Development branch synchronized to the verified main commit; public deployment remains deferred.


## Stage 54 work log — pollinators and clean-river story adventures
- Adds two original Romanian/English branching stories about protecting pollinators and keeping rivers clean.
- Each story includes two choices with distinct consequences and a positive learning message.
- Retains story switching, read-aloud support and per-child completion tracking through the shared story engine.
- Extends automated coverage for the new stories and their learning outcomes.
- PR #24 passed both CI checks and was squash-merged as 340a6c0f91e5dfd3d0ea1a45d22422a6bdaa5300. Main CI run #52828637323 passed the full pipeline. Development branch synchronized to the verified main commit; public deployment remains deferred.


## Stage 55 work log — locally saved creative projects
- Adds named drawing projects stored locally on the device, with a bounded collection of up to 30 projects.
- Supports reopening and deleting saved drawings without sending artwork to a server.
- Preserves SVG export, undo, clear, colour and brush controls.
- Adds component-level coverage for saving, reopening and deleting a drawing project.
- PR #25 passed both CI checks and was squash-merged as b9f4fc8e3a0148770a996a3ac6f1f3957d0f6a19. Main CI run #52829398900 passed the full pipeline. Development branch synchronized to the verified main commit; public deployment remains deferred.


## Stage 56 work log — age-adaptive Word Detective
- Personalizes the number and difficulty of category-discovery rounds using the active child's saved age.
- Provides 3 rounds for ages 3–4, 5 rounds for ages 5–6, 7 rounds for ages 7–10 and all 9 rounds for ages 11–12.
- Adds higher-level classification questions about vertebrates, renewable energy and polygons.
- Keeps a separate completion record for each age band and resets the round state when the active profile changes.
- Adds automated coverage for age-specific challenge selection.
- PR #26 passed both CI checks after making the age-label assertion wait for asynchronous profile loading; it was squash-merged as cd6a04e5198a12699a4dc202a494bbc97b3e6f65. Main CI run #52830560009 passed the full pipeline. Development branch synchronized to the verified main commit; public deployment remains deferred.


## Stage 57 work log — parent progress filters
- Adds a localized area filter to the parent progress report, using the existing activity presentation categories.
- Supports filtering by games, learning, stories, creative work, adventures and other recorded categories as applicable to the child's activity history.
- Resets the filter when the active child changes and shows a localized empty state when a category has no entries.
- Adds automated coverage for selecting a category and verifying unrelated activities are hidden.
- PR #27 passed both CI checks and was squash-merged as 5d25a992fb0bc7a6942beac4e2af7862b4806b85. Main CI run #52831401578 passed the full pipeline. Development branch synchronized to the verified main commit; public deployment remains deferred.


## Stage 58 work log — responsive acceptance for expanded modules
- Adds browser-level acceptance coverage for the Word Detective game and saved-drawing interface at phone, tablet and desktop viewports.
- Verifies key headings and drawing project controls remain visible and that neither route introduces horizontal page overflow.
- Uses the existing Chromium end-to-end pipeline without adding runtime dependencies.
- PR #28 passed both CI checks and was squash-merged as 1e5d909ad702784a85f39c8ace16496aef4c1634. Main CI run #52832318487 passed the full pipeline. Public deployment remains deferred.


## Stage 59 work log — privacy and local-data integrity hardening
- Tightens schema limits for child-profile IDs, avatars, progress IDs and activity IDs to reject oversized imported values.
- Validates that each restored progress record uses the canonical profile/activity composite key, preventing inconsistent or duplicate logical activity records.
- Adds automated negative tests for oversized fields and mismatched progress keys.
- Confirms the documented security boundary: the local PIN is an accidental-access deterrent, not encryption; backups remain unencrypted and local-only.
- PR #29 passed both CI checks and was squash-merged as ed0e9911946c4380b16c92474a8f23e040034f0e. Main CI run #52832994180 passed the full pipeline. Development branch synchronized to the verified main commit; public deployment remains deferred.


## Stage 60 work log — saved drawing storage validation
- Adds a shared Zod schema for locally saved drawings, including approved palette colours, finite canvas coordinates, brush-size bounds, project/stroke limits and unique identifiers.
- Caps saved project data at 30 drawings and 20,000 total points, and refuses to parse or write oversized local-storage payloads.
- Treats malformed or unavailable browser storage safely and surfaces a localized warning instead of trusting arbitrary stored objects.
- Bounds live stroke collection so a single drawing cannot grow without limit.
- Adds automated tests for malformed data, invalid geometry/colours, excessive project counts and total point budgets.
- PR #30 passed both CI checks after fixing the palette state type and was squash-merged as 74af1b7983870788ce916ba50b37e53210d5dc20. Main CI run #52834039401 passed the full pipeline. Development branch synchronized to the verified main commit; public deployment remains deferred.


## Stage 61 work log — offline creative-project recovery
- Adds a Playwright mobile-viewport scenario that creates and saves a named drawing, waits for the PWA service worker to control the page, then reloads while offline.
- Verifies the saved project remains visible and can be reopened after the offline reload.
- Uses the existing service-worker cache and local browser storage without adding network services or dependencies.
- Initial test attempts exposed missing service-worker control sequencing and a pointer interaction that did not create a stroke; both were corrected and the final two PR CI runs passed.
- PR #31 was squash-merged as 11c2a81edf841a10b9bf52e0f76225cb2ce3978d. Main CI run #52835767151 passed the full pipeline. Development branch synchronized to the verified main commit; public deployment remains deferred.


## Stage 62 work log — final cross-module accessibility sweep
- Adds Playwright coverage for all eight main routes at mobile and desktop widths.
- Checks for horizontal overflow and ensures every visible button, link, input, select and textarea exposes an accessible name or associated label.
- Uses the existing Chromium CI pipeline and introduces no runtime dependencies.
- PR #32 passed both CI checks and was squash-merged as c51554d95f78bec918b9a57f9b31026841de9278. Main CI run #52836522927 passed the full pipeline. Development branch synchronized to the verified main commit; public deployment remains deferred.


## Stage 63 work log — AVENTURIO 2.0 final release
- Refreshes the README to describe the delivered learning tracks, games, adventures, interactive stories, creative studio, parent dashboard and offline-first model.
- Updates package version to 2.0.0 and adds a release checklist.
- Restricts automatic GitHub Pages deployment to the explicit final release commit message `AVENTURIO RELEASE 2.0`; ordinary main pushes do not publish.
- The release workflow repeated dependency audits, TypeScript, unit tests, production build, PWA verification and Playwright before deployment; all steps passed.
- PR #33 was squash-merged into main with release commit 64f735b2fb68ef45d9bc2b235101bf1f7a739a59. Main CI run #52837474321 passed. Release workflow #52837474453 passed its build and deployed GitHub Pages successfully; the environment URL was https://mih4ipop4-bot.github.io/Aventurio-web/.
- Development branch synchronized to the final main commit. Automated Chromium offline-reload acceptance passed; physical Android/desktop installation was not independently exercised in the cloud environment.


## Stage 64 work log — final release workflow hardening
- Final audit identified that the manual GitHub Pages workflow_dispatch path did not explicitly restrict the selected ref to main.
- Added an explicit `github.ref == 'refs/heads/main'` guard to both build and deploy jobs, so manually dispatching from aventurio-development cannot publish a development build.
- Updated DEPLOYMENT.md to describe the current published version and the main-only manual release rule.
- Updated SECURITY.md to distinguish completed automated checks from physical Android/desktop acceptance still pending.
- PR #35 was squash-merged as ade3f396a37c100b9266ff9ec7c006c6e5989f4a. PR CI #52914200629 passed and main CI #52914431755 passed all checks. The Pages workflow was correctly skipped for this non-release commit. Development branch synchronized to main.


## Stage 65 work log — parent PIN input sanitization
- Final code review found the PIN input's non-digit filtering regular expression was over-escaped, so non-digit characters were not stripped from pasted input before form validation.
- Corrects the regular expression for both PIN entry and confirmation fields.
- Adds a component test verifying pasted mixed input is normalized to digits before PIN verification.
- PR #36 was squash-merged as b883c49a8cb56574064387c64520ed797cec73d8. PR CI and main CI passed; the PIN sanitization regression test is included. Development branch synchronized to main; public deployment was not triggered.


## Stage 66 work log — screen-time storage failure fallback
- Makes all screen-time localStorage reads, writes and lease cleanup exception-safe.
- If browser storage is unavailable, continues counting visible time in memory for the current tab rather than allowing a storage exception to break the app.
- Keeps the configured limit enforced for the current open tab and documents that persistence/cross-tab sync cannot be guaranteed while storage is blocked.
- Adds a regression test with SecurityError failures for getItem, setItem and removeItem.
- PR #37 was squash-merged as 456bfb5fdc5079c4c3dc1ea34107e0e066344683. Main CI run #52915543908 passed dependency audits, type check, unit tests, production build, PWA verification and Playwright end-to-end tests. Development branch synchronized to main; public deployment was skipped as intended.


## Stage 67 work log — explicit confirmation before destructive backup restore
- The parent dashboard now requires a separate confirmation step before a valid backup can replace existing local profiles and progress.
- The confirmation states the number of profiles and activities being imported, explains that existing records will be replaced, and clarifies that the current device PIN is preserved.
- Cancelling the confirmation leaves existing local data untouched; the actual restore remains inside the existing atomic IndexedDB transaction.
- Adds Romanian and English confirmation copy and a component regression test covering confirm, cancel and data preservation.
- Public deployment remains deferred.


## Stage 68 work log — resilient UI preference storage
- The final storage audit found the Zustand UI-preference store accessed `localStorage` directly, unlike the already-hardened screen-time tracker.
- Adds an exception-safe storage adapter with a per-tab in-memory fallback for blocked or unavailable browser storage.
- Keeps the latest in-memory value authoritative during the current tab session, including after failed writes or removals, so stale persistent values do not reappear.
- Adds unit coverage for normal persistence, blocked reads/writes and failed removal.
- This fallback is session-only when persistent browser storage is unavailable; preferences cannot be guaranteed across reloads in that condition.
- Public deployment remains deferred.


## Stage 69 work log — child profile progress isolation
- Prevents an older asynchronous progress request from overwriting the currently selected child's report after a quick profile switch.
- Clears the visible progress list if the active profile request fails, rather than leaving potentially unrelated previous data on screen.
- Adds a regression test that deliberately resolves the previous child's slower request after switching profiles and verifies that the old child's activity does not appear.
- PR #41 passed all CI checks (dependency audits, TypeScript, unit tests, production build, PWA verification and Playwright E2E) and was squash-merged into main as a562af6e551e629faf226ed05af0fea036256c55.
- Development branch synchronized to the verified main commit. Public deployment remains deferred.


## Stage 70 work log — atomic backup-restore rollback
- Adds a regression test that injects a failure while restored progress is being written, after the restore transaction has already cleared the existing records and added the replacement profile.
- Verifies the IndexedDB transaction rolls back completely: the previous profile and progress remain, replacement data is absent, settings are unchanged and the current device PIN hash/salt are preserved.
- No production code change was required; this stage validates the existing transaction boundary.
- PR #43 passed the complete CI pipeline (dependency audits, TypeScript, unit tests, production build, PWA verification and Playwright E2E) and was squash-merged into main as ed989de7fd1baac89c7169d8847c701431690d46.
- Development branch synchronized to the verified main commit. Public deployment remains deferred.



## Stage 71 work log — backup payload validation
- Adds regression coverage for duplicate child-profile IDs and duplicate progress IDs with differing payloads.
- Rejects unsupported backup formats and versions, and invalid export timestamps.
- PR #45 passed the complete CI workflow and was squash-merged into main as 201af75d17f7d06bcb82063ac6ec775efc55b626.
- Development branch synchronized to the verified main commit. No public deployment was triggered.


## Stage 72 work log — offline family data verification
- Strengthens the Playwright offline regression: after completing an adventure and reloading while offline, the test opens the parent dashboard directly through the app's in-app navigation without restoring connectivity.
- Verifies both child profiles and their isolated progress remain readable from local IndexedDB while offline.
- This stage adds automated coverage only; physical-device airplane-mode testing remains a separate release acceptance task.
- CI pending. Public deployment remains deferred.


## Stage 73 work log — child profile deletion isolation and rollback
- Confirms profile progress remains scoped to the selected profile and that removing one profile does not affect another profile's records.
- Adds failure-injection coverage for the atomic profile/progress deletion transaction: if progress cleanup fails after profile deletion begins, the transaction rolls back and preserves both the profile and its progress.
- PR #47 passed dependency checks, TypeScript, unit tests, production build, PWA verification and Playwright E2E; squash-merged as 13a531af5d6f86e073b836484025236bc679e553.
- Development branch synchronized to the verified main commit. No public deployment was triggered.


## Stage 74 work log — parent PIN credential integrity
- Audited the parent dashboard PIN gate and its PBKDF2 credential storage/verification flow.
- Found that a partially stored credential (hash without salt, or salt without hash) could be mistaken for an unconfigured PIN and expose the PIN setup path.
- The parent dashboard now detects an incomplete credential pair, keeps the gate closed and displays an explicit recovery error instead of allowing a new PIN to be set over the remaining credential.
- Adds a component regression test confirming the gate stays locked and the existing child profile data is unchanged.
- PR #49 passed dependency audits, TypeScript, unit tests, production build, PWA verification and Playwright E2E; squash-merged as fa8d41dadc4d0486e659d9ea5ad9567bda8a3a6d.
- Development branch synchronized to the verified main commit. No public deployment was triggered.
- Security limitation: PBKDF2 protects the stored PIN verifier against straightforward offline guessing better than plaintext storage, but profile/progress records in IndexedDB are not encrypted at rest. Direct browser/device storage access is outside the protection provided by this UI PIN gate.

- PR #50 records the Stage 74 credential-integrity audit and its storage limitation; it passed CI and was squash-merged as ec68c6de9f61d63a66c5fa49b1405412211fd1f9.
- Added an end-to-end reload regression: after creating a parent PIN and child profile, a full page reload returns to the PIN gate, keeps the child's name hidden, rejects an incorrect PIN, and allows access only after the correct PIN is entered.
- PR #51 passed dependency audits, TypeScript, unit tests, production build, PWA verification and Playwright E2E; squash-merged as db5bc221e29440186979b4061ea3ab487b0cad8e.
- Development branch synchronized to the verified main commit. No public deployment was triggered.

- A further review found the parent dashboard was reading child profile and progress records into component memory before PIN verification, even though the locked UI did not render them.
- Profile and progress reads are now deferred until successful parent unlock; in-memory lists are cleared when the parent area is locked. Regression coverage confirms no child profile/progress repository reads occur before unlock and reads begin after a valid PIN.
- PR #53 passed dependency audits, TypeScript, unit tests, production build, PWA verification and Playwright E2E; squash-merged as ddb218d483400b8c1ef6ff6c2ac5c22b24f68217.
- Development branch synchronized to the verified main commit. No public deployment was triggered.
- This is defense-in-depth only. IndexedDB records remain unencrypted at rest; direct access to browser/device storage is not stopped by the parent PIN.


## Post-Stage-63 integration log — 1 January 2027

- **PR #64 — individual mission and game pages:** merged into `main` as `3b7ad7259b4a9e55c420b722f1598591ccfb30f2`. Each adventure mission and game has a dedicated route; special adventure activities remain reachable through the extras page. PR CI passed; the main CI run for that merge passed. Public deployment was skipped.
- **PR #65 — mobile homepage usability:** merged into `main` as `e526b95930637ab54e797ce830c58d1a1ad63d71`. Hero layering, mobile navigation, collapsed secondary homepage sections, grouped accessibility controls and larger learning touch targets were updated. PR CI passed; main CI verification was still running at the next recorded check. Public deployment was skipped.
- **PR #61 — activity parity and guide journey audit:** merged into `main` as `f89b7868643da84f0e83eb63ea5f901f1c46a3e5`. Static audit covers all 58 catalog IDs: 55 integrated, 3 partial, 0 not integrated. Four E2E journey/responsive tests were added. PR CI passed. Main CI run #53171618090 later failed in four new Playwright checks because they searched for CharacterPath while the PR #65 disclosure was collapsed. PR #66 updates those tests to expand “Mai multe activități și progres” first; rerun #53172342891 is pending. Public deployment was skipped.
- **Age-label correction (in progress on a follow-up PR):** the primary category already mapped ages 7–10 and `guideForAge(7)` selected Liana, but the displayed label said “8+”. The consistent guide label is “7+ ani”; the underlying primary difficulty band remains 7–10; no age routing or curriculum assignment is changed.
- **Acceptance boundary:** audio enhancements remain deferred until full application testing. Physical Android/browser acceptance and the security checklist remain separate from automated CI.
