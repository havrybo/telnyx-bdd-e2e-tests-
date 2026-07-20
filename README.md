# Telnyx UI Tests — Cypress + Cucumber

Automated UI tests for the public [telnyx.com](https://telnyx.com) website, written with
**Cypress** and **Cucumber (Gherkin)** following the **Page Object Model**. 16 scenarios
cover the home page, top-navigation mega-menus (Products / Pricing), pricing, solutions,
contact, footer, responsive header, error page, the login link, the Our Network page and
the cookie-consent banner.

No authentication is performed anywhere — auth-related cases only inspect links/attributes.

## Tech stack

- [Cypress](https://www.cypress.io/) 14
- [`@badeball/cypress-cucumber-preprocessor`](https://github.com/badeball/cypress-cucumber-preprocessor) 22 (Gherkin + HTML report)
- [`@bahmutov/cypress-esbuild-preprocessor`](https://github.com/bahmutov/cypress-esbuild-preprocessor) (TypeScript bundling)
- TypeScript, ESLint + Prettier

## Requirements

- **Node.js 20 LTS or newer** and npm (CI runs on Node 22)
- A machine that can reach `https://telnyx.com` (tests run against the live public site)

## Project structure

```
cypress/
├── e2e/
│   ├── features/            # Gherkin feature files (one per logical block)
│   ├── pageobjects/         # Page Object Model — locators (as element fns) + methods
│   └── step_definitions/    # Step definitions, organised the same way as page objects
├── fixtures/
│   └── pages.json           # name → path dictionary used by the unified "open page" step
└── support/
cypress.config.ts            # default config (baseUrl, cucumber preprocessor)
cypress.ci.config.ts         # alternate config: headless/no video, run in Chrome (see scripts)
```

Locators live in the page objects only; feature files contain no logic; steps call page
methods. Near-identical steps are unified with **Cucumber Expressions** (`{string}`), e.g.
`The user opens the {string} dropdown in the top navigation` serves both Products and Pricing.

## Install

```bash
npm install
```

## Run the tests

```bash
npm run cy:open        # interactive runner
npm test               # headless in Firefox, default config
npm run test:chrome    # headless in Chrome, default config
npm run test:ci        # alternate config, headless in Chrome (default npm test uses Firefox)
npm run test:record    # same, and record the run to Cypress Cloud (needs a record key)
```

Run a single feature:

```bash
npx cypress run --spec "cypress/e2e/features/navigation.feature"
```

## HTML report

An HTML report is generated **automatically** after every `cypress run` at:

```
cypress/reports/cucumber-report.html
```

The whole `cypress/reports/` folder is git-ignored (regenerated per run). Open the file in
a browser to view results. `npm run report` prints the report location.

## Cypress Cloud (recorded runs)

The project is also wired to record runs to [Cypress Cloud](https://cloud.cypress.io):

- `projectId` is set in `cypress.config.ts`.
- The **record key** is supplied via the `CYPRESS_RECORD_KEY` environment variable — it is
  never committed.

Record locally:

```bash
CYPRESS_RECORD_KEY=<your-key> npm run test:record
```

In CI the key is read from the GitHub secret `CYPRESS_RECORD_KEY`.

> Prerequisites: the `projectId` must point to **your** Cypress Cloud project, and the
> record key must belong to it. Cypress Cloud recording is complementary to the HTML
> report above — the report/GitHub Pages flow works without it.

## CI / GitHub Pages

`.github/workflows/ci.yml` runs on every push / PR to `main`:

1. installs dependencies (with Cypress binary caching),
2. runs the suite headless and records it to **Cypress Cloud**,
3. publishes the HTML report to **GitHub Pages**.

> One-time setup:
> - in **Settings → Pages**, set **Source = GitHub Actions** so `deploy-pages` can publish;
> - add the repository secret **`CYPRESS_RECORD_KEY`** so the recorded run can authenticate
>   to Cypress Cloud.
