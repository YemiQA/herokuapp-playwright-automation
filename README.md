# Herokuapp UI Automation Framework

UI test automation sandbox for [the-internet.herokuapp.com](https://the-internet.herokuapp.com), built with Playwright (JavaScript) following the Page Object Model (POM) pattern.

## Getting Started

**Prerequisites:** [Node.js](https://nodejs.org) and [Java](https://www.oracle.com/uk/java/technologies/downloads/)

```bash
# Clone the repo
git clone https://github.com/YemiQA/herokuapp-playwright-automation.git
cd herokuapp-playwright-automation

# Install dependencies and browsers
npm install
npx playwright install
```

## Running the Tests

```bash
# Run all tests on all browsers
npx playwright test

# Run on a single browser
npx playwright test --project=chromium

# Run in headed mode
npx playwright test --headed

# Open the HTML report
npx playwright show-report
```

## Author

Olayemi Ojo
