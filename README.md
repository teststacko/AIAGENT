# AI Agent Playwright Project

A comprehensive Playwright testing project for AI Agent MCP automation and E2E testing.

## Project Overview

This project is set up with Playwright for:
- End-to-end (E2E) testing
- Web automation
- Cross-browser testing (Chromium, Firefox, WebKit)
- Test reporting and tracing

## Getting Started

### Installation

Install dependencies:

```bash
npm install
```

### Running Tests

Run all tests:

```bash
npm test
```

Run tests in UI mode:

```bash
npm run test:ui
```

Run tests with headed browser:

```bash
npm run test:headed
```

Debug mode:

```bash
npm run test:debug
```

Run tests for specific browser:

```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

### Generating Tests

Use Codegen to record tests:

```bash
npm run codegen
```

## Project Structure

```
.
├── tests/              # Test files (.spec.ts)
├── playwright.config.ts # Playwright configuration
├── tsconfig.json       # TypeScript configuration
├── package.json        # Project dependencies
└── README.md          # This file
```

## Configuration

### playwright.config.ts

- **testDir**: `./tests` - Location of test files
- **projects**: Configured for Chromium, Firefox, and WebKit
- **reporter**: HTML report generation
- **trace**: Captured on first retry for debugging

## Writing Tests

Example test structure:

```typescript
import { test, expect } from '@playwright/test';

test('example test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle('Example Domain');
});
```

## Test Reports

After running tests, view the HTML report:

```bash
npx playwright show-report
```

## Best Practices

- Use meaningful test descriptions
- Organize tests with `test.describe()` blocks
- Utilize fixtures for common setup
- Keep tests independent and isolated
- Use explicit waits with `expect()` for reliability

## License

MIT
