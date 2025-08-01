# Contacts Application API Test Suite

## Overview

**Name**: Contacts Application API Test Suite  
**Description**: Comprehensive API test cases for authentication and contacts CRUD operations  
**Total Tests**: 22  
**Categories**: 
- Authentication: 11 tests
- Contacts: 11 tests

**API Base URL**: `http://localhost:8080`  
**Authentication**: Bearer Token (Laravel Sanctum)  
**Content Type**: application/json  
**Test Environment**: Cypress E2E

## Test Rules Compliance

✅ **Rule 1**: No app codebase modifications  
✅ **Rule 2**: Clean new data for each test  
✅ **Rule 3**: Proper token management

## Backend Issues & Workarounds

**Known Issues**:
- Missing Request import in `/api/v1/user` endpoint (returns 500)

**Workarounds**:
- Use contact-books endpoint to test token authentication

---

## Authentication Tests (AUTH-001 to AUTH-011)

### AUTH-001: User Registration - Success

**Preconditions**: No existing user with the same email

**Step**: POST `/api/v1/register` with valid user data

**Request**:
```json
{
  "method": "POST",
  "endpoint": "/api/v1/register",
  "body": {
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "password_confirmation": "password123"
  }
}
```

**Expected Result**:
- **Status**: 201
- **Response**:
```json
{
  "user": {
    "name": "Test User",
    "email": "test@example.com"
  },
  "token": "string"
}
```

---

### AUTH-002: User Registration - Invalid Email Format

**Preconditions**: None

**Step**: POST `/api/v1/register` with invalid email format

**Request**:
```json
{
  "method": "POST",
  "endpoint": "/api/v1/register",
  "body": {
    "name": "Test User",
    "email": "invalid-email",
    "password": "password123",
    "password_confirmation": "password123"
  }
}
```

**Expected Result**:
- **Status**: 422
- **Response**:
```json
{
  "errors": {
    "email": ["The email field must be a valid email address."]
  }
}
```

---

### AUTH-003: User Registration - Password Mismatch

**Preconditions**: None

**Step**: POST `/api/v1/register` with mismatched passwords

**Request**:
```json
{
  "method": "POST",
  "endpoint": "/api/v1/register",
  "body": {
    "name": "Test User",
    "email": "test2@example.com",
    "password": "password123",
    "password_confirmation": "differentpassword"
  }
}
```

**Expected Result**:
- **Status**: 422
- **Response**:
```json
{
  "errors": {
    "password": ["The password confirmation does not match."]
  }
}
```

---

### AUTH-004: User Registration - Duplicate Email

**Preconditions**: User with email 'test@example.com' already exists

**Step**: POST `/api/v1/register` with existing email

**Request**:
```json
{
  "method": "POST",
  "endpoint": "/api/v1/register",
  "body": {
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "password_confirmation": "password123"
  }
}
```

**Expected Result**:
- **Status**: 422
- **Response**:
```json
{
  "errors": {
    "email": ["The email has already been taken."]
  }
}
```

---

### AUTH-005: User Registration - Missing Required Fields

**Preconditions**: None

**Step**: POST `/api/v1/register` with empty required fields

**Request**:
```json
{
  "method": "POST",
  "endpoint": "/api/v1/register",
  "body": {
    "name": "",
    "email": "",
    "password": "",
    "password_confirmation": ""
  }
}
```

**Expected Result**:
- **Status**: 422
- **Response**:
```json
{
  "errors": {
    "name": ["The name field is required."],
    "email": ["The email field is required."],
    "password": ["The password field is required."]
  }
}
```

---

### AUTH-006: User Login - Success

**Preconditions**: User with valid credentials exists

**Step**: POST `/api/v1/login` with valid credentials

**Request**:
```json
{
  "method": "POST",
  "endpoint": "/api/v1/login",
  "body": {
    "email": "test@example.com",
    "password": "password123"
  }
}
```

**Expected Result**:
- **Status**: 200
- **Response**:
```json
{
  "user": {
    "name": "Test User",
    "email": "test@example.com"
  },
  "token": "string"
}
```

---

### AUTH-007: User Login - Invalid Credentials

**Preconditions**: User exists but wrong password provided

**Step**: POST `/api/v1/login` with invalid credentials

**Request**:
```json
{
  "method": "POST",
  "endpoint": "/api/v1/login",
  "body": {
    "email": "test@example.com",
    "password": "wrongpassword"
  }
}
```

**Expected Result**:
- **Status**: 401
- **Response**:
```json
{
  "message": "Invalid login credentials"
}
```

---

### AUTH-008: User Login - Missing Email

**Preconditions**: None

**Step**: POST `/api/v1/login` without email field

**Request**:
```json
{
  "method": "POST",
  "endpoint": "/api/v1/login",
  "body": {
    "password": "password123"
  }
}
```

**Expected Result**:
- **Status**: 422
- **Response**:
```json
{
  "errors": {
    "email": ["The email field is required."]
  }
}
```

---

### AUTH-009: User Login - Missing Password

**Preconditions**: None

**Step**: POST `/api/v1/login` without password field

**Request**:
```json
{
  "method": "POST",
  "endpoint": "/api/v1/login",
  "body": {
    "email": "test@example.com"
  }
}
```

**Expected Result**:
- **Status**: 422
- **Response**:
```json
{
  "errors": {
    "password": ["The password field is required."]
  }
}
```

---

### AUTH-010: Get Authenticated User - Success

**Preconditions**: User is authenticated with valid token

**Step**: GET `/api/v1/user` with valid authentication token

**Request**:
```json
{
  "method": "GET",
  "endpoint": "/api/v1/user",
  "headers": {
    "Authorization": "Bearer {token}"
  }
}
```

**Expected Result**:
- **Status**: 200
- **Response**:
```json
{
  "name": "Test User",
  "email": "test@example.com"
}
```

---

### AUTH-011: Get Authenticated User - Unauthorized

**Preconditions**: No authentication token provided

**Step**: GET `/api/v1/user` without authentication token

**Request**:
```json
{
  "method": "GET",
  "endpoint": "/api/v1/user"
}
```

**Expected Result**:
- **Status**: 401
- **Response**:
```json
{
  "message": "Unauthenticated."
}
```

---

## Contacts Tests (CONTACT-001 to CONTACT-011)

### CONTACT-001: List Contacts - Success

**Preconditions**: User is authenticated and contact book exists with contacts

**Step**: GET `/api/v1/contact-books/{contact_book_id}/contacts` with valid authentication

**Request**:
```json
{
  "method": "GET",
  "endpoint": "/api/v1/contact-books/{contact_book_id}/contacts",
  "headers": {
    "Authorization": "Bearer {token}"
  }
}
```

**Expected Result**:
- **Status**: 200
- **Response**:
```json
{
  "type": "array"
}
```

---

### CONTACT-002: List Contacts - Unauthorized

**Preconditions**: No authentication token provided

**Step**: GET `/api/v1/contact-books/{contact_book_id}/contacts` without authentication

**Request**:
```json
{
  "method": "GET",
  "endpoint": "/api/v1/contact-books/{contact_book_id}/contacts"
}
```

**Expected Result**:
- **Status**: 401
- **Response**:
```json
{
  "message": "Unauthenticated."
}
```

---

### CONTACT-003: Create Contact - Success

**Preconditions**: User is authenticated and contact book exists

**Step**: POST `/api/v1/contact-books/{contact_book_id}/contacts` with valid contact data

**Request**:
```json
{
  "method": "POST",
  "endpoint": "/api/v1/contact-books/{contact_book_id}/contacts",
  "headers": {
    "Authorization": "Bearer {token}"
  },
  "body": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890"
  }
}
```

**Expected Result**:
- **Status**: 202
- **Response**:
```json
{
  "message": "Contact creation task has been created"
}
```

---



### CONTACT-004: Create Contact - Unauthorized

**Preconditions**: No authentication token provided

**Step**: POST `/api/v1/contact-books/{contact_book_id}/contacts` without authentication

**Request**:
```json
{
  "method": "POST",
  "endpoint": "/api/v1/contact-books/{contact_book_id}/contacts",
  "body": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890"
  }
}
```

**Expected Result**:
- **Status**: 401
- **Response**:
```json
{
  "message": "Unauthenticated."
}
```

---

### CONTACT-005: Get Contact - Success

**Preconditions**: User is authenticated, contact book exists, and contact exists

**Step**: GET `/api/v1/contact-books/{contact_book_id}/contacts/{contact_id}` with valid authentication

**Request**:
```json
{
  "method": "GET",
  "endpoint": "/api/v1/contact-books/{contact_book_id}/contacts/{contact_id}",
  "headers": {
    "Authorization": "Bearer {token}"
  }
}
```

**Expected Result**:
- **Status**: 200
- **Response**:
```json
{
  "id": "number",
  "contact_book_id": "number",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "created_at": "string",
  "updated_at": "string"
}
```

---

### CONTACT-006: Get Contact - Not Found

**Preconditions**: User is authenticated and contact book exists

**Step**: GET `/api/v1/contact-books/{contact_book_id}/contacts/99999` with non-existent contact ID

**Request**:
```json
{
  "method": "GET",
  "endpoint": "/api/v1/contact-books/{contact_book_id}/contacts/99999",
  "headers": {
    "Authorization": "Bearer {token}"
  }
}
```

**Expected Result**:
- **Status**: 404
- **Response**:
```json
{
  "error": "Resource not found."
}
```

---

### CONTACT-007: Get Contact - Unauthorized

**Preconditions**: No authentication token provided

**Step**: GET `/api/v1/contact-books/{contact_book_id}/contacts/{contact_id}` without authentication

**Request**:
```json
{
  "method": "GET",
  "endpoint": "/api/v1/contact-books/{contact_book_id}/contacts/{contact_id}"
}
```

**Expected Result**:
- **Status**: 401
- **Response**:
```json
{
  "message": "Unauthenticated."
}
```

---

### CONTACT-008: Update Contact - Missing Required Fields

**Preconditions**: User is authenticated, contact book exists, and contact exists

**Step**: PUT `/api/v1/contact-books/{contact_book_id}/contacts/{contact_id}` with empty body

**Request**:
```json
{
  "method": "PUT",
  "endpoint": "/api/v1/contact-books/{contact_book_id}/contacts/{contact_id}",
  "headers": {
    "Authorization": "Bearer {token}"
  },
  "body": {}
}
```

**Expected Result**:
- **Status**: 422
- **Response**:
```json
{
  "errors": {
    "name": ["The name field is required."],
    "email": ["The email field is required."],
    "phone": ["The phone field is required."]
  }
}
```

---

### CONTACT-009: Update Contact - Unauthorized

**Preconditions**: No authentication token provided

**Step**: PUT `/api/v1/contact-books/{contact_book_id}/contacts/{contact_id}` without authentication

**Request**:
```json
{
  "method": "PUT",
  "endpoint": "/api/v1/contact-books/{contact_book_id}/contacts/{contact_id}",
  "body": {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "phone": "0987654321"
  }
}
```

**Expected Result**:
- **Status**: 401
- **Response**:
```json
{
  "message": "Unauthenticated."
}
```

---

### CONTACT-010: Delete Contact - Success

**Preconditions**: User is authenticated, contact book exists, and contact exists

**Step**: DELETE `/api/v1/contact-books/{contact_book_id}/contacts/{contact_id}` with valid authentication

**Request**:
```json
{
  "method": "DELETE",
  "endpoint": "/api/v1/contact-books/{contact_book_id}/contacts/{contact_id}",
  "headers": {
    "Authorization": "Bearer {token}"
  }
}
```

**Expected Result**:
- **Status**: 204
- **Response**: `{}`

---

### CONTACT-011: Delete Contact - Unauthorized

**Preconditions**: No authentication token provided

**Step**: DELETE `/api/v1/contact-books/{contact_book_id}/contacts/{contact_id}` without authentication

**Request**:
```json
{
  "method": "DELETE",
  "endpoint": "/api/v1/contact-books/{contact_book_id}/contacts/{contact_id}"
}
```

**Expected Result**:
- **Status**: 401
- **Response**:
```json
{
  "message": "Unauthenticated."
}
```

---

## Test Summary

| Category | Test Count | Test IDs |
|----------|------------|----------|
| **Authentication** | 11 | AUTH-001 to AUTH-011 |
| **Contacts** | 11 | CONTACT-001 to CONTACT-011 |

**Total Tests**: 22

### Test Coverage by Operation

#### Authentication Operations
- **User Registration**: 5 tests (AUTH-001 to AUTH-005)
- **User Login**: 4 tests (AUTH-006 to AUTH-009)
- **Get Authenticated User**: 2 tests (AUTH-010 to AUTH-011)

#### Contact Operations
- **List Contacts**: 2 tests (CONTACT-001 to CONTACT-002)
- **Create Contact**: 2 tests (CONTACT-003, CONTACT-004)
- **Get Contact**: 3 tests (CONTACT-005 to CONTACT-007)
- **Update Contact**: 2 tests (CONTACT-008 to CONTACT-009)
- **Delete Contact**: 2 tests (CONTACT-010 to CONTACT-011)

### HTTP Status Codes Covered
- **200**: OK (Success responses)
- **201**: Created (User registration success)
- **202**: Accepted (Async job creation)
- **204**: No Content (Delete success)
- **401**: Unauthorized (Authentication failures)
- **404**: Not Found (Resource not found)
- **422**: Unprocessable Entity (Validation errors)
