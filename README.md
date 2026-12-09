# Demo TMB

Standalone deployment of the TurkiUp AI interest and aptitude assessment.

## Routes

- `/tes-minat-bakat` — landing page
- `/tes-minat-bakat/test` — RIASEC questionnaire
- `/tes-minat-bakat/result` — analysis result

## Local development

```bash
npm install
npm start
```

The analysis request expects a production endpoint at `REACT_APP_ANALYZE_API_URL` and posts to `/api/analyze`.
