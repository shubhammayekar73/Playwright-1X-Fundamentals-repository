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

| File                    | Description                                                |
| ----------------------- | ---------------------------------------------------------- |
| `tests/example.spec.ts` | Sample tests covering page title assertions and navigation |

## Configuration

Key settings in `playwright.config.ts`:

- **Test directory**: `./tests`
- **Parallel execution**: enabled (`fullyParallel: true`)
- **Retries**: 2 on CI, 0 locally
- **Reporter**: HTML
- **Trace**: captured on first retry for debugging failed runs
- **Browsers**: Chromium, Firefox, and WebKit

## Troubleshooting

- **Browser not found** — run `npx playwright install` to download browser binaries.
- **Port conflicts** — ensure no other dev server is running on the configured port.
- **Flaky tests** — inspect the HTML report and trace files generated under `test-results/`.

## License

MIT

## Prompt used For creating readme files & other setup then pushing to github:

{{URL}} Please attach the source code with this repository. Add all the folders except for the node_modules folder. Then add a .gitignore also in the node_modules folder. Commit the changes, create a README file, update the README file, and push the code into this.

## Prompt used for creating folder structure of playwright concepts under tests folder :

alt text Please create a folder structure for this and create an empty file which is git-keep, so that we will be keeping this folder also, even though it is empty.

## Prompt used For code changes commit & code push to github:

Commit all the code changes and then push to repository branch {branchname}.
