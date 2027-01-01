# AVENTURIO Stage 75A — Argon2id implementation evaluation

**Status: research complete; target-device benchmark still required.**  
**No production cryptography code or runtime dependency has been added.**

## Executive decision

Use **`hash-wasm` Argon2id v1.3 as the primary implementation candidate for a controlled benchmark**, not yet as an approved production dependency. Keep the final KDF choice and cost parameters open until the same benchmark is run on a representative low-end Android phone and desktop browser.

Why this candidate:
- Current upstream release `v4.13.0` was published 2026-11-07 and includes a rebuilt WebAssembly toolchain, TypeScript/tooling updates, and fixes to binary input handling.
- The package documents Argon2id support, browser and Node.js support, TypeScript declarations, Web Worker use, modular WASM binaries, and zero runtime dependencies.
- Its documented gzipped Argon2 implementation size is approximately 11 kB. This is a package claim and must be confirmed against AVENTURIO's actual production bundle if adopted.
- Source: https://github.com/Daninet/hash-wasm
- Release: https://github.com/Daninet/hash-wasm/releases/tag/v4.13.0
- Package: https://www.npmjs.com/package/hash-wasm

## Alternatives reviewed

### `@noble/hashes` 2.5.1
- Actively maintained, browser-compatible, zero-dependency cryptography package with Argon2id and current releases.
- Its own documentation warns that Argon2 in pure JavaScript is slow compared with native implementations and recommends Scrypt in some cases for performance.
- Its published Cure53 audit scope for version 1.0.0 explicitly excluded Argon2; do not describe the Argon2 implementation as independently audited.
- Good secondary implementation/reference for algorithm test vectors, but not the first performance candidate for a mobile-first app.
- Sources: https://www.npmjs.com/package/@noble/hashes and https://github.com/paulmillr/noble-hashes

### `argon2-browser`
- Browser WASM implementation, but npm reports its latest 1.18.0 release was published years ago (2019/2020-era package history; current listing reports six years). It is not preferred for a new implementation while a more actively released alternative exists.
- Source: https://www.npmjs.com/package/argon2-browser

## Security parameter baseline

OWASP currently lists Argon2id minimum configurations including:
- m=19 MiB, t=2, p=1; or
- m=46 MiB, t=1, p=1; and other memory/CPU trade-offs.

These are password-hashing baselines, not a guarantee that every browser can allocate the memory or complete the operation reliably. The app must benchmark the target hardware and retain a documented security floor. Do not silently lower parameters after an allocation or performance failure.

Source: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html

## Benchmark protocol before production selection

Run the candidate from a Web Worker so KDF work does not freeze the interface. Use a fresh random 16-byte salt for every benchmark derivation. Never use a real PIN or user data in benchmarks.

Test a controlled matrix of Argon2id profiles around the OWASP baseline, measuring:
- warm-up separately from timed runs;
- median and 95th-percentile derivation time across at least 5 runs;
- peak memory / allocation failures where observable;
- UI responsiveness while the Worker runs;
- cancellation, tab backgrounding, reload and offline behavior;
- repeatability after a fresh browser session.

Required target matrix:
1. Android Chrome on a representative lower-end physical device (not desktop emulation).
2. Android Chrome on a more capable device.
3. Current desktop Chromium.
4. Current Firefox and Safari/WebKit where supported.

Acceptance gates:
- No main-thread freeze or unresponsive UI.
- No tab crash, WebAssembly memory failure, or browser termination at the selected profile.
- Unlock derivation must be practical on the lowest supported target device; record actual timings rather than assuming a universal threshold.
- Use the strongest profile that passes the target-device stability and usability gates, while meeting at least the documented OWASP minimum. If no profile meets both, stop and revisit the secret/recovery model; do not silently weaken the KDF.
- Store algorithm name, version, salt, memory, iterations, parallelism and derived-key length in versioned metadata. Validate all imported KDF parameters against strict upper and lower bounds to prevent denial-of-service payloads.

## PIN-specific warning

A 4–8 digit PIN has limited entropy. Argon2id increases the cost of each offline guess, but cannot turn a short PIN into a strong passphrase. The independent recovery key is essential for recovery, not a substitute for a strong PIN against offline guessing. This limitation must remain visible in security documentation and setup UX.

## Stage 75A completion criteria

- [x] Review current browser-compatible Argon2id implementations and maintenance signals.
- [x] Compare bundle, dependency, runtime, and audit caveats.
- [x] Record OWASP baseline and target-device benchmark protocol.
- [x] Build an isolated, non-production benchmark harness.
- [ ] Run and record benchmark on a physical low-end Android device.
- [ ] Run desktop browser compatibility/performance benchmark.
- [ ] Approve final KDF implementation and parameters only after results.

**Current conclusion:** `hash-wasm` is the primary candidate to benchmark. No KDF package has been added to AVENTURIO and no production key derivation behavior has changed.

## Running the local device benchmark

On the development PC, after checking out this branch:

```bash
npm install
npm run benchmark:kdf
```

Open the Vite URL shown in the terminal. To run it on a phone on the same Wi-Fi network, open the PC's LAN address and the displayed Vite port (the Vite server binds to `0.0.0.0`). Keep the phone tab in the foreground. Copy the report shown on the page into the Stage 75A work log. Do not enter any real secret. The page and its assets are a separate developer-only Vite root and are not part of the production PWA build.

The automated Playwright test exercises the same harness on desktop Chromium. It is a regression/smoke test, not a substitute for the physical Android measurement.
