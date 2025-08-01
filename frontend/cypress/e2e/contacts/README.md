# Contacts E2E Tests

This directory contains comprehensive end-to-end tests for the Contacts CRUD operations based on the `testSuite.json` specification.

## Test Files

### `contacts-crud.cy.js`
Main test file containing all 11 test cases covering:

#### List Contacts (2 tests)
- ✅ Successfully list contacts
- ✅ Return 401 when unauthorized

#### Create Contact (2 tests)
- ✅ Successfully create a contact
- ✅ Return 401 when unauthorized

#### Get Contact (3 tests)
- ✅ Successfully get a contact
- ✅ Return 404 when contact not found
- ✅ Return 401 when unauthorized

#### Update Contact (2 tests)
- ✅ Return 422 when missing required fields
- ✅ Return 401 when unauthorized

#### Delete Contact (2 tests)
- ✅ Successfully delete a contact
- ✅ Return 401 when unauthorized

### `contacts-test-runner.cy.js`
Overview and documentation test file.

## Test Implementation Details

### Authentication Flow
Each test follows this pattern:
1. **Register new user** with unique data
2. **Create contact book** for testing
3. **Execute test** with proper authentication
4. **Clean up** test data after completion

### Data Management
- **Unique emails**: Generated using timestamps and random strings
- **Unique names**: Generated for each test user
- **Test isolation**: Each test is completely independent
- **Cleanup**: Automatic cleanup after each test

### Async Job Handling
The application uses async jobs for contact creation/updates:
- **Create Contact**: Returns 202 status with job message
- **Update Contact**: Returns 202 status with job message
- **Wait Strategy**: `cy.waitForJobCompletion()` waits for jobs to complete

### Validation Testing
Validation testing including:
- **Required fields**: name, email, phone (for update operations)
- **Error responses**: Proper 422 status with error messages

## Running the Tests

### Run All Contacts Tests
```bash
npm run cypress:run --spec "cypress/e2e/contacts/*.cy.js"
```

### Run Specific Test File
```bash
npm run cypress:run --spec "cypress/e2e/contacts/contacts-crud.cy.js"
```

### Run in Interactive Mode
```bash
npm run cypress:open
# Then select contacts-crud.cy.js
```

## Prerequisites

Before running contacts tests, ensure:

1. **Backend is running**: `http://localhost:8080`
2. **Frontend is running**: `http://localhost:3000`
3. **Database is accessible**: MySQL on port 3306
4. **Queue workers are running**: For async job processing

## Test Rules Compliance

✅ **Rule 1: No App Codebase Modifications**
- Tests work with existing application code
- No modifications to controllers, models, or routes

✅ **Rule 2: Clean New Data**
- Each test generates unique test data
- No reliance on existing database state
- Automatic cleanup after each test

✅ **Rule 3: Proper Token Management**
- Fresh tokens acquired for each test
- Tokens properly stored and used
- Tokens cleared after test completion

## Expected Test Results

When all tests pass, you should see:
- **11 passing tests** (100% coverage of testSuite.json contact tests)
- **No test data conflicts** (each test uses unique data)
- **Proper authentication** (all auth scenarios tested)
- **Complete CRUD coverage** (Create, Read, Update, Delete)

## Troubleshooting

### Common Issues

1. **401 Unauthorized errors**: Check that tokens are being properly managed
2. **404 Not Found errors**: Ensure contact books and contacts exist before testing
3. **422 Validation errors**: Verify test data meets validation requirements
4. **Async job timeouts**: Increase wait time in `cy.waitForJobCompletion()`

### Debug Mode

To run tests with detailed logging:
```bash
npx cypress run --spec "cypress/e2e/contacts/*.cy.js" --config video=true
```

This will record videos and provide detailed logs for debugging. 