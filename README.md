# Playwright + TypeScript + Allure Starter

Demo target: https://era.run

## Commands
- Install deps & browsers:
  ```bash
  npm ci || npm install
  npx playwright install --with-deps
  ```
- Run tests:
  ```bash
  npm test
  ```
- Generate & open Allure report (Java 8+ may be required):
  ```bash
  npm run allure:generate
  npm run allure:open
  ```
