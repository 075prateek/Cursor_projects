# API Endpoints Documentation

This document describes all available API endpoints for testing in Postman or other API clients.

## Base URL

- **Local Development**: `http://localhost:3000`
- **Production**: `https://your-domain.com`

## Authentication

All endpoints require authentication via NextAuth.js session cookies. When testing in Postman, you need to get the session cookie from your browser.

### Step-by-Step: Getting Session Cookie for Postman

1. **Sign in to your app in the browser**
   - Open `http://localhost:3000` in your browser
   - Click "Sign in with Google" and complete the authentication

2. **Get the session cookie from browser DevTools**
   - **Chrome/Edge**: Press `F12` or `Right-click → Inspect`
   - Go to the **Application** tab (Chrome) or **Storage** tab (Firefox)
   - In the left sidebar, expand **Cookies** → `http://localhost:3000`
   - Look for a cookie named `next-auth.session-token` (or `__Secure-next-auth.session-token` in production)
   - Copy the **Value** of this cookie

3. **Add the cookie to Postman**
   - In Postman, go to your request
   - Click on the **Headers** tab
   - Add a new header:
     - **Key**: `Cookie`
     - **Value**: `next-auth.session-token=<paste-your-cookie-value-here>`
   
   **OR** use the **Cookies** tab in Postman:
   - Click on **Cookies** link below the "Send" button
   - Add a cookie:
     - **Domain**: `localhost`
     - **Path**: `/`
     - **Name**: `next-auth.session-token`
     - **Value**: `<paste-your-cookie-value-here>`

### Alternative: Using Postman Interceptor (Easier)

1. **Install Postman Interceptor** (Chrome extension)
   - Install from Chrome Web Store
   - Enable it in Postman (Settings → Interceptor)

2. **Capture cookies automatically**
   - Sign in to your app in the browser
   - Postman Interceptor will automatically capture cookies
   - Your requests will include the session cookie automatically

### Required Headers

```
Content-Type: application/json
Cookie: next-auth.session-token=<your-session-token>
```

**Note**: Session cookies expire after a period of inactivity. If you get a 401 error, sign in again and update the cookie value.

---

## API Endpoints

### 1. Get All API Keys

**GET** `/api/api-keys`

Get all API keys for the authenticated user.

**Request:**
- Method: `GET`
- Headers:
  - `Content-Type: application/json`
  - `Cookie: next-auth.session-token=<token>`

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "key_1234567890_abc123",
      "name": "My API Key",
      "description": "No description provided",
      "key": "sk_live_1234567890abcdef",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

**Response (401 Unauthorized):**
```json
{
  "success": false,
  "error": "Unauthorized. Please sign in to access this resource."
}
```

---

### 2. Create API Key

**POST** `/api/api-keys`

Create a new API key for the authenticated user.

**Request:**
- Method: `POST`
- Headers:
  - `Content-Type: application/json`
  - `Cookie: next-auth.session-token=<token>`
- Body:
```json
{
  "name": "My New API Key",
  "description": "Optional description",
  "key": "sk_live_1234567890abcdef"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "key_1234567890_abc123",
    "name": "My New API Key",
    "description": "Optional description",
    "key": "sk_live_1234567890abcdef",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Response (400 Bad Request):**
```json
{
  "success": false,
  "error": "Name and key are required"
}
```

---

### 3. Get Single API Key

**GET** `/api/api-keys/[id]`

Get a specific API key by ID for the authenticated user.

**Request:**
- Method: `GET`
- Headers:
  - `Content-Type: application/json`
  - `Cookie: next-auth.session-token=<token>`
- URL Parameters:
  - `id`: API key ID (e.g., `key_1234567890_abc123`)

**Example URL:**
```
GET http://localhost:3000/api/api-keys/key_1234567890_abc123
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "key_1234567890_abc123",
    "name": "My API Key",
    "description": "No description provided",
    "key": "sk_live_1234567890abcdef",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "error": "API key not found"
}
```

---

### 4. Update API Key

**PUT** `/api/api-keys/[id]`

Update an existing API key for the authenticated user.

**Request:**
- Method: `PUT`
- Headers:
  - `Content-Type: application/json`
  - `Cookie: next-auth.session-token=<token>`
- URL Parameters:
  - `id`: API key ID (e.g., `key_1234567890_abc123`)
- Body:
```json
{
  "name": "Updated API Key Name",
  "description": "Updated description",
  "key": "sk_live_updated_key_value"
}
```

**Example URL:**
```
PUT http://localhost:3000/api/api-keys/key_1234567890_abc123
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "key_1234567890_abc123",
    "name": "Updated API Key Name",
    "description": "Updated description",
    "key": "sk_live_updated_key_value",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T11:45:00.000Z"
  }
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "error": "API key not found"
}
```

---

### 5. Delete API Key

**DELETE** `/api/api-keys/[id]`

Delete an API key for the authenticated user.

**Request:**
- Method: `DELETE`
- Headers:
  - `Content-Type: application/json`
  - `Cookie: next-auth.session-token=<token>`
- URL Parameters:
  - `id`: API key ID (e.g., `key_1234567890_abc123`)

**Example URL:**
```
DELETE http://localhost:3000/api/api-keys/key_1234567890_abc123
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "API key deleted successfully"
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "error": "API key not found"
}
```

---

### 6. Validate API Key

**POST** `/api/validate-api-key`

Validate if an API key exists and is valid.

**Request:**
- Method: `POST`
- Headers:
  - `Content-Type: application/json`
  - `Cookie: next-auth.session-token=<token>`
- Body:
```json
{
  "apiKey": "sk_live_1234567890abcdef"
}
```

**Response (200 OK - Valid):**
```json
{
  "success": true,
  "valid": true,
  "data": {
    "id": "key_1234567890_abc123",
    "name": "My API Key"
  }
}
```

**Response (200 OK - Invalid):**
```json
{
  "success": false,
  "valid": false,
  "error": "Invalid API key"
}
```

---

### 7. GitHub Summarizer

**POST** `/api/github-summarizer`

Summarize a GitHub repository README using AI.

**Request:**
- Method: `POST`
- Headers:
  - `Content-Type: application/json`
  - `Cookie: next-auth.session-token=<token>`
- Body:
```json
{
  "apiKey": "sk_live_1234567890abcdef",
  "readmeContent": "# My Awesome Project\n\nThis is a sample README file..."
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "valid": true,
  "data": {
    "id": "key_1234567890_abc123",
    "name": "My API Key",
    "summary": "This project is a comprehensive solution for...",
    "cool_facts": [
      "Built with Next.js and React",
      "Uses PostgreSQL for data storage",
      "Implements Google SSO authentication"
    ]
  }
}
```

**Response (200 OK - Invalid API Key):**
```json
{
  "success": false,
  "valid": false,
  "error": "Invalid API key"
}
```

---

## Postman Collection Setup

### Step 1: Create a New Collection

1. Open Postman
2. Click "New" → "Collection"
3. Name it "API Key Manager"

### Step 2: Set Collection Variables

Go to the collection settings and add these variables:

- `base_url`: `http://localhost:3000`
- `session_token`: (leave empty, will be set after login)

### Step 3: Create Environment (Optional)

Create a Postman Environment with:
- `base_url`: `http://localhost:3000`
- `session_token`: (your session token)

### Step 4: Add Requests

Create requests for each endpoint:

1. **Get All API Keys**
   - Method: `GET`
   - URL: `{{base_url}}/api/api-keys`
   - Headers: `Cookie: next-auth.session-token={{session_token}}`

2. **Create API Key**
   - Method: `POST`
   - URL: `{{base_url}}/api/api-keys`
   - Headers: `Cookie: next-auth.session-token={{session_token}}`
   - Body (raw JSON):
   ```json
   {
     "name": "Test API Key",
     "description": "Created from Postman",
     "key": "sk_test_1234567890"
   }
   ```

3. **Get Single API Key**
   - Method: `GET`
   - URL: `{{base_url}}/api/api-keys/{{api_key_id}}`
   - Headers: `Cookie: next-auth.session-token={{session_token}}`

4. **Update API Key**
   - Method: `PUT`
   - URL: `{{base_url}}/api/api-keys/{{api_key_id}}`
   - Headers: `Cookie: next-auth.session-token={{session_token}}`
   - Body (raw JSON):
   ```json
   {
     "name": "Updated Name",
     "description": "Updated description",
     "key": "sk_updated_key"
   }
   ```

5. **Delete API Key**
   - Method: `DELETE`
   - URL: `{{base_url}}/api/api-keys/{{api_key_id}}`
   - Headers: `Cookie: next-auth.session-token={{session_token}}`

6. **Validate API Key**
   - Method: `POST`
   - URL: `{{base_url}}/api/validate-api-key`
   - Headers: `Cookie: next-auth.session-token={{session_token}}`
   - Body (raw JSON):
   ```json
   {
     "apiKey": "sk_test_1234567890"
   }
   ```

7. **GitHub Summarizer**
   - Method: `POST`
   - URL: `{{base_url}}/api/github-summarizer`
   - Headers: `Cookie: next-auth.session-token={{session_token}}`
   - Body (raw JSON):
   ```json
   {
     "apiKey": "sk_test_1234567890",
     "readmeContent": "# My Project\n\nDescription here..."
   }
   ```

---

## Getting Your Session Token

### Method 1: Browser DevTools

1. Open your app in the browser: `http://localhost:3000`
2. Sign in with Google
3. Open DevTools (F12)
4. Go to **Application** tab (Chrome) or **Storage** tab (Firefox)
5. Expand **Cookies** → `http://localhost:3000`
6. Find the cookie named `next-auth.session-token`
7. Copy its value
8. Paste it into Postman's `session_token` variable

### Method 2: Postman Interceptor

1. Install Postman Interceptor extension
2. Enable it in Postman
3. Sign in through the browser
4. Postman will automatically capture the session cookie

---

## Error Responses

All endpoints may return these error responses:

**401 Unauthorized:**
```json
{
  "success": false,
  "error": "Unauthorized. Please sign in to access this resource."
}
```

**401 Unable to Identify User:**
```json
{
  "success": false,
  "error": "Unable to identify user"
}
```

**500 Internal Server Error:**
```json
{
  "success": false,
  "error": "Failed to process request",
  "message": "Error details here"
}
```

---

## Notes

- All endpoints require authentication
- User can only access their own API keys
- API keys are scoped to the authenticated user
- Session tokens expire after a period of inactivity
- If you get 401 errors, sign in again and update your session token
