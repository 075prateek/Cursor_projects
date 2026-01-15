# High-Level Architecture

## Overview

This is a **Next.js 14 App Router** application that provides an API Key Management System with Google SSO authentication, built with React, Supabase (PostgreSQL), and integrated with OpenAI for AI-powered features.

---

## Architecture Pattern

**Full-Stack Next.js Application** using:
- **Frontend**: React Server Components (RSC) + Client Components
- **Backend**: Next.js API Routes (Route Handlers)
- **Database**: Supabase (PostgreSQL)
- **Authentication**: NextAuth.js with Google OAuth
- **AI Integration**: Langchain.js + OpenAI

---

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │ Landing Page │  │  Dashboard   │  │  Playground   │         │
│  │  (page.js)   │  │  (dashboards)│  │  (playground) │         │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘         │
│         │                  │                  │                  │
│         └──────────────────┼──────────────────┘                  │
│                            │                                      │
│                    ┌───────▼────────┐                            │
│                    │  AppLayout     │                            │
│                    │  (Sidebar)    │                            │
│                    └───────┬───────┘                            │
│                            │                                      │
│                    ┌───────▼────────┐                            │
│                    │ SessionProvider│                            │
│                    │ (NextAuth)     │                            │
│                    └────────────────┘                            │
└────────────────────────────┼──────────────────────────────────────┘
                             │
                             │ HTTP Requests
                             │ (with Session Cookies)
                             │
┌────────────────────────────▼──────────────────────────────────────┐
│                      API LAYER (Next.js Routes)                    │
├───────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌──────────────────┐  ┌──────────────────┐  ┌─────────────────┐│
│  │ /api/auth/       │  │ /api/api-keys/   │  │ /api/github-    ││
│  │ [...nextauth]    │  │ GET, POST        │  │ summarizer     ││
│  │ (OAuth Handler)  │  │                  │  │                ││
│  └────────┬─────────┘  └────────┬─────────┘  └────────┬────────┘│
│           │                     │                      │         │
│  ┌────────▼─────────┐  ┌────────▼─────────┐  ┌───────▼───────┐│
│  │ /api/api-keys/   │  │ /api/validate-   │  │               ││
│  │ [id]             │  │ api-key          │  │               ││
│  │ GET, PUT, DELETE │  │ POST             │  │               ││
│  └──────────────────┘  └──────────────────┘  └───────────────┘│
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │              Authentication Middleware                        │ │
│  │  requireAuth() → getSession() → getUserIdFromSession()        │ │
│  └─────────────────────────────────────────────────────────────┘ │
└────────────────────────────┬────────────────────────────────────┘
                              │
                              │ Supabase Client
                              │ (REST API)
                              │
┌─────────────────────────────▼─────────────────────────────────────┐
│                      DATABASE LAYER                                │
├────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌──────────────────────┐      ┌──────────────────────┐          │
│  │   users              │      │   api_keys           │          │
│  │   ───────            │      │   ───────            │          │
│  │   id (PK)            │◄─────┤   user_id (FK)       │          │
│  │   email              │      │   id (PK)            │          │
│  │   name               │      │   name               │          │
│  │   image              │      │   description        │          │
│  │   created_at         │      │   key_value          │          │
│  │   updated_at         │      │   created_at         │          │
│  └──────────────────────┘      │   updated_at         │          │
│                                 └──────────────────────┘          │
│                                                                     │
│  Hosted on: Supabase (PostgreSQL)                                 │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                    EXTERNAL SERVICES                               │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌──────────────┐      ┌──────────────┐      ┌──────────────┐   │
│  │   Google     │      │   OpenAI     │      │   Supabase   │   │
│  │   OAuth      │      │   API        │      │   (Database)  │   │
│  │              │      │              │      │               │   │
│  └──────────────┘      └──────────────┘      └──────────────┘   │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Layer Breakdown

### 1. **Client Layer (Frontend)**

#### **Pages** (`app/`)
- **`page.js`**: Landing page with hero, features, API demo, and Google SSO login
- **`dashboards/page.js`**: Main dashboard for managing API keys (CRUD operations)
- **`playground/page.js`**: API testing playground
- **`protected/page.js`**: Protected route for API key validation testing

#### **Components** (`app/components/`)
- **`AppLayout.js`**: Shared layout wrapper with sidebar navigation
- **`ApiDemo.js`**: Interactive API demo component for landing page

#### **Dashboard Components** (`app/dashboards/components/`)
- **`Sidebar.js`**: Navigation sidebar (collapsible, responsive)
- **`DashboardHeader.js`**: Page header with title and action buttons
- **`ApiKeysTable.js`**: Table/card view for displaying API keys
- **`ApiKeyModal.js`**: Modal for creating/editing API keys
- **`SearchBar.js`**: Search functionality for filtering keys
- **`Toast.js`**: Toast notification component
- **`LoadingState.js`**: Loading indicator
- **`EmptyState.js`**: Empty state messages

#### **Hooks** (`app/dashboards/hooks/`)
- **`useApiKeys.js`**: Custom hook for API key CRUD operations
- **`useToast.js`**: Custom hook for toast notifications

#### **Providers** (`app/providers/`)
- **`SessionProvider.js`**: NextAuth session provider wrapper

---

### 2. **API Layer (Backend)**

#### **Authentication** (`app/api/auth/[...nextauth]/route.js`)
- Handles Google OAuth flow via NextAuth.js
- Creates/updates user records in Supabase on first login
- Manages JWT session tokens

#### **API Key Management** (`app/api/api-keys/`)
- **`route.js`**: 
  - `GET /api/api-keys` - List all API keys for authenticated user
  - `POST /api/api-keys` - Create new API key
- **`[id]/route.js`**:
  - `GET /api/api-keys/[id]` - Get single API key
  - `PUT /api/api-keys/[id]` - Update API key
  - `DELETE /api/api-keys/[id]` - Delete API key

#### **API Key Validation** (`app/api/validate-api-key/route.js`)
- `POST /api/validate-api-key` - Validate if an API key exists

#### **GitHub Summarizer** (`app/api/github-summarizer/route.js`)
- `POST /api/github-summarizer` - AI-powered README summarization
- Uses Langchain.js + OpenAI
- Requires valid API key in request body

---

### 3. **Service Layer** (`lib/`)

#### **Authentication** (`lib/auth.js`)
- **`getSession()`**: Retrieves NextAuth session
- **`requireAuth()`**: Middleware to protect API routes (returns 401 if not authenticated)
- **`getUserIdFromSession()`**: Extracts user ID from session and ensures user exists in Supabase

#### **Database** (`lib/supabaseClient.js`)
- Initializes Supabase client with environment variables
- Custom fetch implementation for SSL certificate handling (development)
- Handles API key authentication for Supabase requests

#### **Database Schema** (`lib/schema.sql`)
- Defines `users` and `api_keys` tables
- Includes indexes, triggers, and foreign key constraints

---

### 4. **Database Layer (Supabase PostgreSQL)**

#### **Tables**

**`users`**
- `id` (VARCHAR, PK) - Google account ID
- `email` (VARCHAR, UNIQUE)
- `name` (VARCHAR)
- `image` (TEXT)
- `created_at`, `updated_at` (TIMESTAMP)

**`api_keys`**
- `id` (VARCHAR, PK) - Generated key ID
- `name` (VARCHAR)
- `description` (TEXT)
- `key_value` (TEXT) - The actual API key
- `user_id` (VARCHAR, FK → users.id)
- `created_at`, `updated_at` (TIMESTAMP)

#### **Relationships**
- One-to-Many: `users` → `api_keys` (one user can have many API keys)
- Foreign Key: `api_keys.user_id` references `users.id` (CASCADE DELETE)

---

## Data Flow

### **Authentication Flow**

```
1. User clicks "Sign in with Google"
   ↓
2. NextAuth redirects to Google OAuth
   ↓
3. User authorizes on Google
   ↓
4. Google redirects back with auth code
   ↓
5. NextAuth exchanges code for tokens
   ↓
6. signIn callback: Save/update user in Supabase
   ↓
7. Session created with JWT token
   ↓
8. Session cookie set in browser
   ↓
9. User authenticated
```

### **API Key CRUD Flow**

```
1. User performs action (Create/Read/Update/Delete)
   ↓
2. Frontend sends HTTP request to API route
   ↓
3. API route calls requireAuth()
   ↓
4. requireAuth() checks session cookie
   ↓
5. If authenticated, getUserIdFromSession()
   ↓
6. Extract user_id from session
   ↓
7. Perform database operation (scoped to user_id)
   ↓
8. Return response to frontend
   ↓
9. Frontend updates UI
```

### **GitHub Summarizer Flow**

```
1. User submits README content + API key
   ↓
2. POST /api/github-summarizer
   ↓
3. requireAuth() validates session
   ↓
4. Validate API key exists in database
   ↓
5. Create Langchain chain with OpenAI
   ↓
6. Invoke chain with readmeContent
   ↓
7. Return structured output (summary + cool_facts)
   ↓
8. Display results in UI
```

---

## Key Technologies

### **Frontend**
- **Next.js 14** (App Router)
- **React 18** (Server Components + Client Components)
- **TailwindCSS** (Styling)
- **NextAuth.js** (Authentication)

### **Backend**
- **Next.js API Routes** (Route Handlers)
- **Supabase JS Client** (Database operations)
- **Langchain.js** (AI chain orchestration)
- **OpenAI API** (LLM for summarization)

### **Database**
- **Supabase** (Hosted PostgreSQL)
- **PostgreSQL** (Relational database)

### **Authentication**
- **NextAuth.js** (Session management)
- **Google OAuth 2.0** (SSO provider)

---

## Security Features

1. **Authentication Required**: All API routes protected with `requireAuth()`
2. **User-Scoped Data**: All operations filtered by `user_id` from session
3. **Session-Based Auth**: JWT tokens stored in HTTP-only cookies
4. **API Key Validation**: Keys validated against database before use
5. **Foreign Key Constraints**: Database-level referential integrity

---

## Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# NextAuth
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
NEXTAUTH_URL=
NEXTAUTH_SECRET=

# OpenAI
OPENAI_API_KEY=
```

---

## File Structure

```
app/
├── api/                    # API routes (backend)
│   ├── auth/              # Authentication endpoints
│   ├── api-keys/          # API key CRUD endpoints
│   ├── validate-api-key/  # API key validation
│   └── github-summarizer/ # AI summarization
├── components/            # Shared components
├── dashboards/            # Dashboard page + components
├── playground/            # API testing page
├── protected/             # Protected route example
├── providers/             # React context providers
├── layout.js              # Root layout
└── page.js                # Landing page

lib/
├── auth.js                # Authentication utilities
├── supabaseClient.js      # Supabase client setup
├── schema.sql             # Database schema
└── schema-update.sql      # Migration scripts
```

---

## Design Patterns

1. **Server Components First**: Default to RSC, use Client Components only when needed
2. **Custom Hooks**: Encapsulate business logic (`useApiKeys`, `useToast`)
3. **Component Composition**: Break down large pages into smaller components
4. **Middleware Pattern**: `requireAuth()` for route protection
5. **Service Layer**: Separate database operations from API routes
6. **User-Scoped Queries**: All database queries filtered by `user_id`

---

## Scalability Considerations

- **Database Indexing**: Indexes on `user_id`, `email`, `name`, `created_at`
- **Connection Pooling**: Supabase connection pooler for efficient connections
- **Server Components**: Reduced client-side JavaScript for better performance
- **API Route Separation**: Each endpoint is independent and scalable
- **Stateless Authentication**: JWT-based sessions, no server-side session storage

---

## Future Enhancements

- Rate limiting for API endpoints
- API key usage analytics
- Webhook support
- Multi-provider authentication (GitHub, Microsoft, etc.)
- API key rotation
- Audit logging
