---
bug_id: BUG-002
status: open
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

## TDD Fix Plan (proposed, NOT applied — diagnose only)

1. **RED**: test that `handleShare` calls `shareAsync` with the URI and
   `{ mimeType: 'application/pdf', UTI: 'com.adobe.pdf' }` when generation
   succeeded — capturing the desired contract without a file-existence gate.
   **GREEN**: remove the `new File(uri).exists` gate entirely; call
   `Sharing.shareAsync(uri, { mimeType: 'application/pdf', UTI: 'com.adobe.pdf',
   dialogTitle: 'Share worksheet PDF' })` inside the try, keep the catch that
   surfaces `error.message`.
   **verify**: `bun test && bun run build`

2. **RED** (optional hardening): if a file check is still wanted, use
   `expo-file-system/legacy` `getInfoAsync(uri)` (the pre-existing API that
   worked against these paths before ded22e41) instead of the new `File` class.
   **verify**: on-device: Generate PDF → Share → share sheet opens.

3. **Optional diagnostic**: temporarily `console.log(uri, uri === String, file?.exists)`
   around the share path to confirm whether `exists` is false vs the URI being malformed.

**REFACTOR**: drop any dead file-check code once (2) is not needed.

## Acceptance Criteria

- [ ] Tapping "Share PDF" after a successful Generate opens the share sheet.
- [ ] No false "File missing" alert when the PDF was generated.
- [ ] Share failure (if any) surfaces the actual platform error message.
- [ ] Existing 34 tests still pass.

## Resolution

<!-- filled in by validate-fix -->
