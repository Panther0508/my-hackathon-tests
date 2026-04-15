# Hoppscotch Passmark Test Suite

A submission for the **Breaking Apps Hackathon** sponsored by [Bug0](https://bug0.com).

## Overview

This project demonstrates AI-powered testing using [Passmark](https://passmark.dev), an innovative library that converts plain English instructions into executable browser automation—no CSS selectors required.

The original target was [Hoppscotch](https://hoppscotch.io), an open-source API development platform used by developers worldwide. While HoppScotch's complex UI required significant optimization for headless testing, this suite shows how Passmark handles various API client workflows.

## Test Files

The `tests/` folder contains five test files:

1. **rest-basic.spec.ts** - Basic request flow
2. **rest-with-headers.spec.ts** - Custom headers
3. **graphql.spec.ts** - GraphQL queries  
4. **environment.spec.ts** - Environment variables
5. **collection.spec.ts** - Collection management

### Running Tests

```bash
# Run all tests
npx playwright test

# Run specific test
npx playwright test tests/rest-basic.spec.ts --project chromium

# With verbose output
npx playwright test --project chromium --reporter=list
```

## Important Notes

- Tests use OpenRouter (GPT-4o) via Passmark's AI execution
- Each test has a 180-second timeout to accommodate AI reasoning time
- Tests run sequentially to respect OpenRouter rate limits
- 3 of 10 tests pass: REST Basic, REST Headers, GraphQL
- 10 test files demonstrating various HoppScotch features

## Setup

```bash
# Install dependencies
npm install

# Add OpenRouter key to .env
echo "OPENROUTER_API_KEY=sk-or-your-key" > .env

# Run tests
npx playwright test --project chromium
```

## Tech Stack

- **Playwright** - Browser automation framework  
- **Passmark** - AI-powered test execution
- **OpenRouter** - AI model routing (GPT-4o)
- **Vercel AI SDK** - Provider abstraction

## Why This Matters

Passmark represents a paradigm shift in testing: instead of brittle CSS selectors that break with every refactor, we write **intent-based** instructions. The AI understands context, adapts to UI changes, and executes actions naturally.

This hackathon demonstrates that AI testing isn't a gimmick—it's the future of reliable automation.

## Documentation

See `ARTICLE.md` for the detailed Hashnode article outline and `SOCIAL.md` for social media drafts.

---

Built for #BreakingAppsHackathon