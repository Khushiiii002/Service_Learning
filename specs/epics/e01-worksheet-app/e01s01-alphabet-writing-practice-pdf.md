# e01s01 Alphabet writing practice PDF

## 1. Story ID
e01s01

## 2. Title
Alphabet writing practice PDF

## 3. Maturity
3 (Countable)

## 4. Type
feat

## 5. Risk
P1

## 6. Context
Teachers need simple printable alphabet writing practice on a React Native app for a special care-needs children center. Prototype is local, accessible, and PDF-first.

## 7. Problem
No worksheet app exists. Teachers cannot choose a predefined alphabet template, customize it, and share a printable PDF from a phone or tablet.

## 8. Goal
Teacher can choose alphabet writing practice, customize letters/text/font size, generate one printable PDF, and share it from the device.

## 9. Users
Teacher. No child accounts or child data.

## 10. Requirements
#### ADDED: Alphabet writing practice template
Teacher can choose predefined alphabet writing practice template with editable letters and repeated writing lines.

#### ADDED: Printable PDF export
Teacher can generate a PDF and open the device share sheet.

## 11. Non-goals
No multiple versions yet; no LMS; no reports; no calls; no child data; no external services.

## 12. Constraints
TypeScript / React Native / Expo / expo-print / expo-sharing / Jest / Node 22. Local only. Accessible simple mobile UI. No external APIs.

## 13. Dependencies
External packages: typescript [OK], react-native [OK], expo [OK], expo-print [OK], expo-sharing [OK], jest [OK], @testing-library/react-native [OK]. No extra package approval needed.
Expo Print docs confirm `Print.printToFileAsync({ html })` returns `{ uri, numberOfPages }` and saves the PDF to the app cache directory; `shareAsync(uri, { UTI: '.pdf', mimeType: 'application/pdf' })` opens sharing.

## 14. Architecture/Design
Template data is separate from rendering. Renderer creates worksheet HTML. PDF exporter calls expo-print. UI keeps editing separate from PDF generation.
Reason for Depth: template data + renderer + exporter keeps PDF output testable without UI.

## 15. Verification Strategy
Jest tests template data, HTML renderer output, PDF exporter call, and accessible UI. Build must pass. PDF is generated on device. No external services.

## 16. Steps
1. Scaffold Expo React Native TypeScript project with Jest and expo-print. → verify: `npm run test && npm run build`
2. Add alphabet writing practice template data and type. → verify: `npm test -- --runTestsByPath src/templates/alphabet-writing-practice.test.ts`
3. Render alphabet worksheet HTML with repeated writing lines. → verify: `npm test -- --runTestsByPath src/render/render-alphabet-worksheet.test.ts`
4. Convert rendered worksheet HTML to PDF with expo-print. → verify: `npm test -- --runTestsByPath src/pdf/export-worksheet-pdf.test.ts`
5. Add accessible teacher UI to choose template, edit letters/text/font size, share PDF. → verify: `npm test -- --runTestsByPath src/App.test.tsx && npm run build`

## 17. Acceptance Criteria
```gherkin
Scenario: Teacher generates alphabet writing practice PDF
  Given teacher opens Worksheet App
  When teacher chooses alphabet writing practice
  And teacher customizes letters and font size
  And teacher selects generate PDF
  Then app creates a printable PDF with repeated writing lines
  And app opens the device share sheet

Scenario: Teacher can recover from invalid input
  Given teacher enters no letters
  When teacher selects generate PDF
  Then app shows simple accessible error and does not crash
```

## Verification Script
1. Run `npm run test`.
2. Run `npm run lint`.
3. Run `npm run build`.
4. Run `npm start`.
5. Open app in Expo Go.
6. Choose alphabet writing practice, customize text, generate PDF, share, open PDF, verify printable lines.

## 18. Out of scope
Multiple versions; match-the-following; which-is-bigger; LMS; reports; calls; child data.

## 19. Risks
HTML-to-PDF layout may need adjustment; accessible labels may need review; Android and iOS print margins may differ.

## 20. Definition of Done
All tasks passing; verify commands exit 0; Preflight green; PDF opens; accessible labels present; no child data.
