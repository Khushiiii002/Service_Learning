# e01s04 Generate multiple versions as PDF

## 1. Story ID
e01s04

## 2. Title
Generate multiple versions as PDF

## 3. Maturity
3 (Countable)

## 4. Type
feat

## 5. Risk
P0

## 6. Context
Teachers need several versions of the same worksheet template on the React Native app.

## 7. Problem
Only single worksheet generation exists.

## 8. Goal
Teacher can generate multiple versions of one template and share all versions as PDF.

## 9. Users
Teacher. No child data.

## 10. Requirements
#### ADDED: Multiple versions
Teacher chooses version count; app generates deterministic variants; all versions export as PDF.

## 11. Non-goals
No cloud sync; no child data; no printing automation.

## 12. Constraints
Local; accessible; simple; no external services.

## 13. Dependencies
expo-print [OK], expo-sharing [OK]; no extra packages.

## 14. Architecture/Design
Version generator produces multiple rendered worksheets; HTML renderer combines versions; expo-print exports one PDF.

## 15. Verification Strategy
Test version count, deterministic variation, PDF page count; build green.

## 16. Steps
1. Add version count input. → verify: `npm test -- src/render`
2. Generate multiple rendered versions. → verify: `npm test -- src/render`
3. Export all versions as one PDF with expo-print. → verify: `npm test -- src/pdf`

## 17. Acceptance Criteria
```gherkin
Scenario: Teacher generates multiple versions
  Given teacher chooses a template
  When teacher chooses version count greater than one
  Then app generates that many versions
  And app exports all versions as one PDF
  And app opens the device share sheet
```

## Verification Script
1. Run `npm run test`.
2. Run `npm run build`.
3. Run `npm start`.
4. Generate multiple versions and inspect PDF page count.

## 18. Out of scope
No printing automation; no cloud sync.

## 19. Risks
Variation may need tuning; page breaks may need adjustment.

## 20. Definition of Done
Verify commands exit 0; PDF has expected version count.
