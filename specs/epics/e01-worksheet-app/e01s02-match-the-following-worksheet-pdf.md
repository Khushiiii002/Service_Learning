# e01s02 Match-the-following worksheet PDF

## 1. Story ID
e01s02

## 2. Title
Match-the-following worksheet PDF

## 3. Maturity
3 (Countable)

## 4. Type
feat

## 5. Risk
P1

## 6. Context
Teachers need simple match-the-following worksheets on the React Native app.

## 7. Problem
No match-the-following template exists.

## 8. Goal
Teacher can choose match-the-following, edit pairs, customize format, and share a printable PDF.

## 9. Users
Teacher. No child data.

## 10. Requirements
#### ADDED: Match-the-following template
Predefined template with editable pairs and printable PDF export.

## 11. Non-goals
No child data; no external services; no automatic grading.

## 12. Constraints
TypeScript / React Native / Expo / expo-print / expo-sharing; local; accessible.

## 13. Dependencies
expo-print [OK], expo-sharing [OK]; no extra packages.

## 14. Architecture/Design
Reuse template data + HTML renderer + expo-print PDF exporter.

## 15. Verification Strategy
Jest template/render/PDF tests; build green.

## 16. Steps
1. Add match-the-following template data. → verify: `npm test -- src/templates`
2. Render match-the-following worksheet HTML. → verify: `npm test -- src/render`
3. Export PDF with expo-print. → verify: `npm test -- src/pdf`

## 17. Acceptance Criteria
```gherkin
Scenario: Teacher exports match-the-following PDF
  Given teacher chooses match-the-following
  When teacher edits pairs and selects generate PDF
  Then app creates a printable PDF
  And app opens the device share sheet
```

## Verification Script
1. Run `npm run test`.
2. Run `npm run build`.
3. Run `npm start`.
4. Generate and open PDF in Expo Go.

## 18. Out of scope
No grading; no child data.

## 19. Risks
Layout may need adjustment on small screens.

## 20. Definition of Done
Verify commands exit 0; PDF opens.
