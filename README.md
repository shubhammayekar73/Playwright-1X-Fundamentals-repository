# Playwright 1X Fundamentals

A Playwright test automation repository containing fundamental test programs written with the Playwright Test framework.

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm

## Installation

```bash
npm install
npx playwright install
```

## Project Structure

```
.
├── tests/                  # Playwright test specs
├── .gitignore              # Ignores node_modules and Playwright artifacts
├── playwright.config.ts    # Playwright configuration
├── package.json            # Project dependencies and metadata
└── package-lock.json       # Locked dependency versions
```

## Running Tests

```bash
# Run all tests
npx playwright test

# Run tests in a specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit

# Run tests in headed mode
npx playwright test --headed
```

## Viewing Reports

```bash
npx playwright show-report
```

## Test Files

| File | Description |
|------|-------------|
| `tests/example.spec.ts` | Sample tests covering page title assertions and navigation |

## License

MIT
