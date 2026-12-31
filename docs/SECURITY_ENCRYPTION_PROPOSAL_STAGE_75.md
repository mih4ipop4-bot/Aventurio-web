# AVENTURIO Stage 75 — Proposal: local data encryption architecture

**Status: proposal only — not approved for implementation.**  
**Base:** `b1cae95069ce99af268c071d5e8937a256368372`  
**Scope:** technical design and acceptance criteria only. No application code, database schema, dependencies, or public deployment are changed by this proposal.

## 1. Current security boundary

AVENTURIO stores child profiles, progress, and app settings in the browser's IndexedDB database (`aventurio-local`). The parent PIN verifier is derived with PBKDF2-HMAC-SHA-256 (120,000 iterations) and a random 16-byte salt. The PIN currently gates the parent interface; it does **not** encrypt IndexedDB records. A person or program with direct access to browser storage may read or alter those records.

The PIN gate returns to locked state on reload/remount, and parent profile/progress reads are deferred until unlock. Those controls reduce accidental exposure in the UI but are not encryption at rest.

## 2. Security goals and non-goals

### Goals
- Encrypt child profiles, progress, and private settings before they are persisted to IndexedDB.
- Authenticate ciphertext and bind each encrypted record to its store, record identifier, and schema version.
- Require an explicit unlock after a fresh app load; keep the encryption key only in application memory while unlocked.
- Preserve offline operation.
- Provide a tested migration path from existing plaintext databases without silently discarding data.
- Provide a recovery path that does not depend on the forgotten PIN.
- Make backup/export and restore behavior explicit and testable.

### Non-goals / limitations
- Browser encryption cannot protect data while the app is unlocked against malicious code running in the same origin, browser extensions with sufficient access, or a compromised device.
- A short numeric PIN alone is not a strong offline secret. Increasing PBKDF2 iterations does not create entropy that the PIN does not have.
- Best-effort clearing of JavaScript memory on lock cannot guarantee cryptographic erasure because garbage collection and browser internals are outside app control.
- This is not a replacement for device encryption, OS account security, or secure device backups.

## 3. Proposed key hierarchy

1. Generate a random 256-bit Data Encryption Key (DEK) using `crypto.getRandomValues`.
2. Encrypt records with AES-256-GCM using a fresh, unique 96-bit nonce for every encryption operation. Never reuse a nonce with the same DEK.
3. Derive a Key Encryption Key (KEK) from the parent secret using a memory-hard KDF (prefer Argon2id after reviewing a maintained browser-compatible implementation, bundle size, licensing, and mobile performance). PBKDF2-HMAC-SHA-256 is the fallback only if Argon2id cannot be supported and its lower resistance to offline guessing is clearly disclosed.
4. Use the KEK to wrap the random DEK. Store only KDF parameters, salt, wrapped DEK, nonce, format version, and non-secret metadata in IndexedDB.
5. Generate a separate high-entropy recovery key (at least 128 bits; preferably 256 bits). Show it once during setup, require the parent to confirm it was saved, and use it to wrap the same DEK independently of the PIN. Store only the recovery-key-wrapped DEK and its parameters.
6. Keep the existing PIN verifier separate from the encryption key wrapping. Do not treat successful verification of the old PIN hash as proof that an encryption key can be recovered.

**Important decision:** The parent must approve a recovery method before encryption is enabled. If the recovery key is lost and the PIN is forgotten, encrypted data is unrecoverable. There must be no hidden master key or server-side recovery.

## 4. Unlock, lock, and PIN changes

- Fresh launch/reload starts locked. No child records are decrypted or rendered before unlock.
- Successful PIN entry derives the KEK, unwraps the DEK, and verifies it by authenticating a known encrypted metadata record before changing UI state to unlocked.
- Wrong PIN, malformed metadata, failed GCM authentication, or unsupported crypto version must fail closed with a neutral error; do not reset credentials or overwrite data.
- Locking removes references to the DEK/derived keys from app state as best effort, clears decrypted profile/progress state, and returns to the lock screen.
- Changing the PIN unwraps the existing DEK and re-wraps it under the new PIN-derived KEK. It must not re-encrypt all child records.
- Recovery-key rotation must be a separate explicit flow and must verify the new recovery key before invalidating the old one.

## 5. Migration from existing plaintext data

Migration must be opt-in, clearly explained, and restart-safe.

1. Detect the legacy schema and show a migration screen before changing any existing records.
2. Require the parent PIN and recovery-key setup/confirmation before migration begins.
3. Read legacy records in bounded batches; encrypt into a separate versioned encrypted-record store. Do not overwrite or delete the plaintext source during this phase.
4. Verify record counts, identifiers, and authenticated decryption of every staged record.
5. In one final IndexedDB transaction, mark the encrypted store active and record the migration completion marker. Only after successful activation may legacy plaintext stores be cleared.
6. On interruption or failure before activation, keep the legacy data intact and allow a safe retry. On failure after activation, the encrypted copy must remain authoritative; never automatically fall back to plaintext.
7. Keep a user-exportable backup available before migration. Explain that this backup is plaintext unless separately encrypted.

Migration must be tested with quota errors, tab closure/reload at each phase, malformed legacy records, duplicate identifiers, and transaction aborts.

## 6. Backup and restore

- Default export should be an encrypted backup containing ciphertext records and the minimum metadata required for recovery.
- The recovery key must be able to restore a backup on another browser/device without the old browser's IndexedDB.
- If a plaintext export is retained for interoperability, make it a separate, clearly warned action requiring an explicit confirmation; never silently downgrade.
- Restore must validate format/version and authenticate all encrypted records before replacing current data.
- Use staging plus an atomic activation/swap so a failed import leaves the existing family data usable.
- Preserve the local encryption configuration unless the user explicitly chooses to replace it with the backup's configuration.
- Never include PIN verifier secrets in a plaintext backup.

## 7. Data model and crypto envelope

Each encrypted record should contain:
- `formatVersion`
- `recordType`
- `recordId`
- `nonce` (unique 96-bit AES-GCM nonce)
- `ciphertext` (including authentication tag)
- optional non-sensitive indexing metadata only where required

Use canonical additional authenticated data (AAD), for example the tuple `appId | formatVersion | storeName | recordId`. Reject mismatched IDs/types/versions. Do not store child names, ages, progress labels, or other sensitive values in plaintext indexes. Any searchable fields left in plaintext must be explicitly justified and disclosed.

## 8. Performance and compatibility gates

Before approval for production implementation:
- Benchmark KDF setup and unlock time on a representative low-end Android phone and desktop browser.
- Confirm Web Crypto AES-GCM support in target browsers and test offline PWA operation.
- Verify Argon2id implementation maintenance, security review history, licensing, CSP/WASM compatibility, and bundle impact.
- Set explicit memory/time parameters for the KDF based on measured mobile performance and a documented threat model.
- Define behavior for browsers with unavailable Web Crypto, storage quota exhaustion, private browsing restrictions, and unsupported crypto versions. Fail closed without deleting data.

## 9. Required test plan

- Correct PIN unlocks; incorrect PIN never unlocks.
- Recovery key unlocks/restores independently of PIN.
- Ciphertext tampering, wrong AAD, wrong nonce, and wrong key are rejected.
- No plaintext child names/progress/settings appear in encrypted IndexedDB stores or exported encrypted backups.
- Lock and reload clear visible decrypted data and return to locked state.
- PIN change and recovery-key rotation preserve the DEK and all data.
- Migration succeeds for empty and populated databases; interrupted migration is restart-safe.
- Quota errors and transaction aborts preserve either the complete legacy dataset or the complete active encrypted dataset, never a partial mixed state.
- Failed backup restore leaves the currently active family data intact.
- Two tabs cannot corrupt key state or write mixed plaintext/encrypted formats.
- Automated tests are supplemented by physical Android Chrome/PWA and desktop browser acceptance.

## 10. Decisions required before implementation

The following must be approved explicitly:
1. **Recovery policy:** require a one-time recovery key, or choose another documented recovery mechanism. Recommendation: one-time high-entropy recovery key, user-held; no server recovery.
2. **Unlock secret:** retain a 4–8 digit PIN for convenience with a memory-hard KDF and recovery key, or introduce a longer passphrase. A short PIN remains vulnerable to sufficiently resourced offline guessing if an attacker obtains the wrapped DEK.
3. **Backup policy:** encrypted-only by default, with plaintext export available only as a separate warned action.
4. **Migration:** opt-in migration after a verified pre-migration backup; existing users are not silently migrated.
5. **Compatibility:** browsers without required cryptographic support cannot access encrypted data until opened in a supported browser; do not downgrade to plaintext.

## 11. Proposed implementation sequence after approval

- Stage 75A: finalize threat model, recovery UX, and KDF decision; benchmark candidate KDF.
- Stage 75B: implement crypto primitives and envelope with isolated unit tests; no production data migration.
- Stage 75C: add versioned encrypted storage alongside legacy stores and repository abstraction.
- Stage 75D: implement unlock/lock, PIN change, recovery-key setup and recovery flows.
- Stage 75E: implement restart-safe opt-in migration and failure-injection tests.
- Stage 75F: encrypted backup/restore with atomic replacement and corruption tests.
- Stage 75G: full CI, PWA/offline tests, physical Android/desktop acceptance, security review, then release decision.

No implementation stage should begin until the decisions in Section 10 are approved. Public deployment remains out of scope until final release approval.
