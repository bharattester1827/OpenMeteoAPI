# Activity Ranking API – Weather Forecast Based

# Overview
This project demonstrates how to test a weather-based activity ranking feature using:
- Manual test scripts
- BDD scenarios in Gherkin
- Automated tests (Playwright for frontend, Mocha + Supertest for backend)

# Structure
- `manual-test-script.md`: Manual testing instructions
- `bdd-scenarios.feature`: Gherkin scenarios
- `tests/frontend`: Playwright TypeScript tests
- `tests/backend`: API tests using Mocha + Supertest

# Run Frontend Tests (Playwright)
cd tests/frontend
npm install 
#npm install --save-dev supertest @types/supertest
#npm install chai @types/chai --save-dev
#npm i --save-dev @types/mocha
#npm install --save-dev @playwright/test
npx plyawright install
npx playwright test

# Run Backend Tests (Mocha + Supertest)
cd tests/backend
npm install 
#npm install --save-dev supertest @types/supertest
#npm install chai @types/chai --save-dev
#npm i --save-dev @types/mocha
npx mocha -r ts-node/register activityApi.spec.ts
