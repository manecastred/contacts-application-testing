# Auth E2E Tests

This directory contains comprehensive end-to-end tests for the Authentication operations based on the `testSuite.json` specification.

## Test Files

### `login-crud.cy.js`
Main test file containing all 11 test cases covering:

#### User Registration (5 tests)
- ✅ Successfully register a new user
- ✅ Return 422 when email format is invalid
- ✅ Return 422 when password confirmation does not match
- ✅ Return 422 when email already exists
- ✅ Return 422 when missing required fields

#### User Login (4 tests)
- ✅ Successfully login with valid credentials
- ✅ Return 401 when credentials are invalid
- ✅ Return 422 when email is missing
- ✅ Return 422 when password is missing

#### Get Authenticated User (2 tests)
- ✅ Successfully get authenticated user
- ✅ Return 401 when unauthorized

### `login-test-runner.cy.js`
Overview and documentation test file.

## Test Implementation Details

### Authentication Flow
Each test follows this pattern:
1. **Register new user** with unique data
2. **Execute test** with proper authentication
3. **Clean up** test data after completion

### Data Management
- **Unique emails**: Generated using timestamps and random strings
- **Unique names**: Generated for each test user
- **Test isolation**: Each test is completely independent
- **Cleanup**: Automatic cleanup after each test

### Token Management
The application uses Bearer token authentication:
- **Registration**: Returns token upon successful registration
- **Login**: Returns token upon successful login
- **Token Storage**: Tokens stored in Cypress environment for authenticated requests

### Validation Testing
Comprehensive validation testing including:
- **Required fields**: name, email, password, password_confirmation
- **Email format**: Valid email address validation
- **Password confirmation**: Matching password validation
- **Error responses**: Proper 422 status with error messages

## Running the Tests

### Run All Auth Tests
```bash
npm run cypress:run --spec "cypress/e2e/auth/*.cy.js"
```

### Run Specific Test File
```bash
npm run cypress:run --spec "cypress/e2e/auth/login-crud.cy.js"
```

### Run in Interactive Mode
```bash
npm run cypress:open
# Then select login-crud.cy.js
```

## Prerequisites

Before running auth tests, ensure:

1. **Backend is running**: `http://localhost:8080`
2. **Frontend is running**: `http://localhost:3000`
3. **Database is accessible**: MySQL on port 3306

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
- **11 passing tests** (100% coverage of testSuite.json authentication tests)
- **No test data conflicts** (each test uses unique data)
- **Proper authentication** (all auth scenarios tested)
- **Complete authentication coverage** (Register, Login, Get User)

## Troubleshooting

### Common Issues

1. **401 Unauthorized errors**: Check that tokens are being properly managed
2. **422 Validation errors**: Verify test data meets validation requirements
3. **500 Server errors**: Ensure backend is properly configured and running
4. **Timeout errors**: Increase timeout values in cypress.config.js if needed

### Debug Mode

To run tests with detailed logging:
```bash
npx cypress run --spec "cypress/e2e/auth/*.cy.js" --config video=true
```

This will record videos and provide detailed logs for debugging. 