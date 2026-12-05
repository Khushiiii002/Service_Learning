---
bug_id: BUG-002
status: resolved
severity: medium
scope: pdf-share
title: Share PDF reports "generated pdf not found" after worksheet generation
---

# BUG-002 Share PDF reports "generated pdf not found"

## Problem

Actual: After generating a worksheet PDF, tapping **Share PDF** shows the alert
"The generated PDF was not found. Please generate it again." (button label "File missing").

Expected: The share sheet opens with the generated PDF attached.

Reproduce: open app → pick a template → Generate PDF → tap **Share PDF**.

## Root Cause Analysis

This is a regression introduced by 3c73d763 / ded22e41, **not** by the original
share bug. The alert text comes from `handleShare` in `src/App.tsx`:

```ts
const file = new File(uri);          // new expo-file-system API, added in ded22e41
if (!file.exists) {
  setUri(null);
  Alert.alert('File missing', 'The generated PDF was not found. ...');
  return;
}
```

Verified facts (from `node_modules` inspection):

1. `Print.printToFileAsync({ html })` on Android writes the PDF to
   `{context.cacheDir}/Print/<uuid>.pdf`. The returned `uri` is
   `file:///<absolute path>` via `Uri.fromFile(file)`.
2. The promise resolves from `onRenderFinished` (after `onWriteFinished`), i.e.
   only after the file has been fully written to disk. The file exists at the
   moment JS receives `uri`.
3. The expo-print docs' own share flow calls `Sharing.shareAsync(uri)` directly.
   No existence check is performed anywhere in the official example.
4. Our `new File(uri).exists` (new `expo-file-system` API) is the only thing
   between the user and a share attempt, and it is the exact branch that shows
   this alert. So the check returned `false` for a file that exists on disk.

Why the check can return false (candidate mechanisms, not yet device-verified):

- **JS-side URI round-trip.** `new File(uri)` calls `Paths.join(uri)`, which re-serializes
  through `new URL(...)`. In Hermes (React Native's JS engine), URL handling of
  `file://` URIs with percent-encoded characters or platform-specific path forms
  can yield a path whose native `File.isFile()` returns false. The native side
  then reports `exists = false` without the file ever being gone.
- **New `expo-file-system` semantics in Expo Go.** `File.exists` is a native property
  backed by `FileSystemFile.exists` → `checkPermission(READ) && File.isFile()`.
  Any discrepancy between the URI object the JS layer built and the path the
  native layer checks (e.g. double-normalization, scheme stripping, or Expo Go's
  cache sandboxing) yields `false`.
- Either way, the file on disk is not missing; the predicate is failing.

Also worth noting: passing a full `file://` URI as the *first* constructor
argument to `File` is not the documented usage pattern (docs use
`new File(Paths.cache, 'name.pdf')`); mixing a full URI into the segment joiner
is fragile.

Security impact: NONE. No exploit path identified.

## Secondary issue (the original "Share error")

The pre-fix report ("Share PDF giving problem to share error") was the generic
`catch` branch showing "Failed to share PDF". Contributing causes addressed in
3c73d763: no `mimeType`/`UTI` on the share intent, no `isAvailableAsync()` check,
and a generic error message. That fix is independent of this regression.

## Follow-up: Expo Go cache sandbox rejection

Removing the `exists` gate exposed the underlying native failure:

```
Call to function 'ExpoSharing.shareAsync' has been rejected.
Caused by: Not allowed to read file under given URL.
```

Diagnosis from `node_modules` and the Expo Go sources:

1. `expo-sharing` validates the URI with
   `appContext.filePermission.getPathPermissions(...)`
   (`SharingModule.getLocalFileFoUrl`). In Expo Go that service is
   `ScopedFilePermissionService`, which only permits reads under
   `scopedContext.filesDir`, `scopedContext.cacheDir`, and
   `scopedContext.noBackupFilesDir` (the `ExperienceData/<scope>` directories).
2. `expo-print` writes to `appContext.reactContext.cacheDir/Print/...`, and Expo
   Go's module registry builds the React context from the *base* context
   (`scopedContext.context`), not the scoped one. The PDF therefore lands outside
   the scoped cache and is rejected even though it exists.
3. This also explains the original `new File(uri).exists === false`: that property
   is backed by the same read-permission check.

`copyAsync` cannot bridge the gap because it performs the same read check on the
source path. The fix instead asks `printToFileAsync` for `base64` (read natively
by expo-print, bypassing the file-permission service) and writes the payload into
`expo-file-system`'s cache directory, which Expo Go scopes to the experience.

## Acceptance Criteria

- [x] Tapping "Share PDF" after a successful Generate opens the share sheet.
- [x] No false "File missing" alert when the PDF was generated.
- [x] Share failure (if any) surfaces the actual platform error message.
- [x] Existing tests still pass.

## Resolution

Fixed on 2026-12-05 in two parts:

1. Removed the `new File(uri).exists` gate from `handleShare` in `src/App.tsx`
   (and the unused `expo-file-system` import), so a valid generated PDF is not
   discarded before sharing.
2. Changed `exportWorksheetPdf` (`src/pdf/export-worksheet-pdf.ts`) to call
   `Print.printToFileAsync({ html, base64: true })`, then write the payload via
   `expo-file-system/legacy` `writeAsStringAsync` into `FileSystem.cacheDirectory`
   as `worksheet-<timestamp>.pdf`. That cache directory is the scoped, shareable
   location in Expo Go, so `Sharing.shareAsync` can read it and open the sheet.

`expo-file-system` is now declared as a direct dependency (`~58.0.16`).

TDD evidence:
- RED (existence gate): `src/App.test.tsx` stubbed `File.exists === false`; the
  share test failed because `shareAsync` was never called.
- RED (sandbox): `src/pdf/__tests__/export-worksheet-pdf.test.ts` asserted the
  base64-to-cache write contract; all three tests failed against the old export.
- GREEN: `bun test` → 37 pass, 0 fail; `bun run lint` → clean; `bun run build`
  → clean.
- The App test now asserts `shareAsync` receives the scoped-cache URI plus the
  PDF options, and that no alert is shown.

Remaining on-device verification: Expo Go (Android) → Generate PDF → Share PDF →
share sheet opens.

**Confirmed 2026-12-05:** user ran the Expo Go device check and reported it
working (Generate → Share PDF). Recorded in `specs/verifications/e01-verify.yaml`.
