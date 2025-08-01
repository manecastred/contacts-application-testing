# Cypress E2E Testing Setup

This directory contains the Cypress end-to-end testing configuration and test files for the Contacts Application.

## Setup

Cypress has been installed and configured with the following features:

### Configuration
- **Base URL**: `http://localhost:3000` (React frontend)
- **API URL**: `http://localhost:8080` (Laravel backend)
- **Viewport**: 1280x720
- **Timeouts**: 10 seconds for commands and requests

### Custom Commands
The following custom commands are available:

#### Authentication
- `cy.registerUser(email, password, name)` - Register a new user
- `cy.loginUser(email, password)` - Login with existing user
- `cy.clearToken()` - Clear stored authentication token
- `cy.authenticatedRequest(options)` - Make authenticated API requests

#### Test Data Generation
- `cy.generateUniqueEmail()` - Generate unique email for tests
- `cy.generateUniqueName()` - Generate unique name for tests

#### Contact Management
- `cy.createContactBook(name)` - Create a new contact book
- `cy.createContact(contactBookId, contactData)` - Create a new contact

#### Utilities
- `cy.cleanupTestData()` - Clean up test data after tests
- `cy.waitForJobCompletion()` - Wait for async jobs to complete

## Test Rules

All tests follow these established rules:

1. **Clean New Data**: Each test uses fresh, unique test data
2. **Proper Token Management**: Tokens are acquired, used, and discarded properly
3. **Test Suite Health Validation**: All test are supplied with "test-runner" scripts that validate that test suite is in good condition to run

## Running Tests

### Open Cypress Test Runner (Interactive)
```bash
npm run cypress:open
# or
npm run test:e2e:open
```

## Running Specific Test Suites

### Authentication Tests (AUTH)
Run all authentication-related tests including user registration, login, and authentication verification:

```bash
# Run authentication tests only
npx cypress run --spec "cypress/e2e/auth/login-crud.cy.js"

# Run authentication test runner (documentation tests)
npx cypress run --spec "cypress/e2e/auth/login-test-runner.cy.js"

# Run both authentication test files
npx cypress run --spec "cypress/e2e/auth/"
```

**Authentication Test Coverage:**
- User Registration (5 tests)
- User Login (4 tests) 
- Get Authenticated User (2 tests)
- **Total: 11 test cases**

### Contacts Tests (CONTACTS)
Run all contacts CRUD operation tests including create, read, update, and delete operations:

```bash
# Run contacts tests only
npx cypress run --spec "cypress/e2e/contacts/contacts-crud.cy.js"

# Run contacts test runner (documentation tests)
npx cypress run --spec "cypress/e2e/contacts/contacts-test-runner.cy.js"

# Run both contacts test files
npx cypress run --spec "cypress/e2e/contacts/"
```

**Contacts Test Coverage:**
- List Contacts (2 tests)
- Create Contact (2 tests)
- Get Contact (3 tests)
- Update Contact (2 tests)
- Delete Contact (2 tests)
- **Total: 11 test cases**

### Setup Verification Tests
Run basic setup and configuration verification tests:

```bash
# Run setup verification tests
npx cypress run --spec "cypress/e2e/setup.cy.js"
```

**Setup Test Coverage:**
- Application accessibility
- API connectivity
- Test data generation
- **Total: 3 test cases**

## Test Structure

```
cypress/
├── e2e/                    # Test files
│   ├── setup.cy.js        # Setup verification tests (3 tests)
│   ├── auth/              # Authentication tests
│   │   ├── login-crud.cy.js        # Core authentication CRUD tests (11 tests)
│   │   └── login-test-runner.cy.js # Documentation and overview tests (6 tests)
│   └── contacts/          # Contact CRUD tests
│       ├── contacts-crud.cy.js        # Core contacts CRUD tests (11 tests)
│       └── contacts-test-runner.cy.js # Documentation and overview tests (6 tests)
├── fixtures/              # Test data files
├── support/               # Support files
│   ├── commands.js        # Custom commands
│   └── e2e.js            # Global configuration
└── README.md             # This file
```

## Prerequisites

Before running tests, ensure:

1. **Backend is running**: `http://localhost:8080`
2. **Frontend is running**: `http://localhost:3000`
3. **Database is accessible**: MySQL on port 3306

## Test Data Management

- Each test generates unique data using timestamps and random strings
- Test data is automatically cleaned up after each test
- No reliance on existing database state
- Tests are completely isolated and can run in any order

 