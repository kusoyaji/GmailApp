# Frontend Development Guide - Gmail Inbox Manager

## ✅ Backend Authentication Status

Your backend has **FULLY WORKING** authentication with:

### 1. **Email/Password Login** ✅
- **Endpoint:** `POST http://localhost:8080/api/auth/login`
- **Request Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "token": "eyJhbGciOiJIUzUxMiJ9...",
    "refreshToken": "eyJhbGciOiJIUzUxMiJ9...",
    "tokenType": "Bearer",
    "expiresIn": 86400000,
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "profilePictureUrl": null,
      "oauthProvider": "local",
      "isEmailVerified": false,
      "isActive": true,
      "subscriptionTier": "ENTRY",
      "createdAt": "2024-01-01T10:00:00",
      "lastLogin": "2024-01-01T10:00:00"
    }
  }
  ```

### 2. **User Registration** ✅
- **Endpoint:** `POST http://localhost:8080/api/auth/register`
- **Request Body:**
  ```json
  {
    "email": "newuser@example.com",
    "password": "securePassword123",
    "firstName": "Jane",
    "lastName": "Smith",
    "timezone": "America/New_York"
  }
  ```
- **Response:** Same as login (includes JWT token)

### 3. **Google OAuth2 Login** ✅
- **Initiate OAuth:** Navigate to `http://localhost:8080/oauth2/authorization/google`
- **Flow:**
  1. User clicks "Sign in with Google"
  2. Redirected to Google consent screen
  3. After approval, redirected back to backend
  4. Backend processes OAuth, creates/updates user
  5. Redirects to frontend: `http://localhost:4200/oauth2/redirect?token=xxx&refreshToken=yyy`
- **Backend automatically:**
  - Creates user account if new
  - Stores Google access token for Gmail API access
  - Generates JWT token
  - Redirects with tokens

### 4. **Token Refresh** ✅
- **Endpoint:** `POST http://localhost:8080/api/auth/refresh`
- **Headers:** `Authorization: Bearer <refresh-token>`

### 5. **Protected Endpoints** ✅
All API endpoints require JWT token in header:
```
Authorization: Bearer <token>
```

---

## 🚀 Angular Frontend Development Prompts

Use these prompts with GitHub Copilot or ChatGPT to build your Angular frontend:

---

### **PROMPT 1: Project Setup & Configuration**

```
I need to set up an Angular 20 project for a Gmail Inbox Manager application. The backend API is running on http://localhost:8080.

Create:
1. Environment configuration files (environment.ts, environment.development.ts) with:
   - apiUrl: 'http://localhost:8080/api'
   - oauthUrl: 'http://localhost:8080/oauth2/authorization/google'
   - frontendUrl: 'http://localhost:4200'

2. Install and configure these dependencies:
   - Angular Material (@angular/material)
   - HTTP interceptor for JWT tokens
   - Angular Router guards for authentication

3. Create a proxy.conf.json to handle CORS during development:
   {
     "/api": {
       "target": "http://localhost:8080",
       "secure": false,
       "changeOrigin": true
     },
     "/oauth2": {
       "target": "http://localhost:8080",
       "secure": false,
       "changeOrigin": true
     }
   }

Update angular.json to use this proxy configuration.
```

---

### **PROMPT 2: Authentication Service**

```
Create an Angular authentication service (auth.service.ts) with the following features:

1. Properties:
   - Store JWT token, refresh token, and user profile in localStorage
   - BehaviorSubject for current user state
   - isAuthenticated$ observable

2. Methods:
   - login(email: string, password: string): Observable<AuthResponse>
   - register(userData: UserRegistrationRequest): Observable<AuthResponse>
   - logout(): void (clear tokens and redirect to login)
   - handleOAuthCallback(token: string, refreshToken: string): void
   - refreshToken(): Observable<AuthResponse>
   - getToken(): string | null
   - getCurrentUser(): Observable<UserProfile>
   - isAuthenticated(): boolean

3. API Integration:
   - POST /api/auth/login
   - POST /api/auth/register
   - POST /api/auth/refresh

4. Token Storage:
   - Store in localStorage: 'access_token', 'refresh_token', 'user_profile'
   - Auto-refresh token before expiration

Include TypeScript interfaces for:
- AuthResponse { token, refreshToken, tokenType, expiresIn, user }
- UserProfile { id, email, firstName, lastName, profilePictureUrl, subscriptionTier, etc. }
- LoginRequest { email, password }
- UserRegistrationRequest { email, password, firstName, lastName, timezone }
```

---

### **PROMPT 3: HTTP Interceptor**

```
Create an HTTP interceptor (jwt.interceptor.ts) that:

1. Automatically adds JWT token to all API requests:
   - Add 'Authorization: Bearer <token>' header
   - Skip for login, register, and OAuth endpoints

2. Handle 401 Unauthorized responses:
   - Attempt to refresh token automatically
   - If refresh fails, logout and redirect to login page
   - Retry the original request with new token

3. Handle errors gracefully:
   - Show user-friendly error messages
   - Log errors to console

Register this interceptor in app.config.ts providers.
```

---

### **PROMPT 4: Route Guards**

```
Create authentication guards:

1. AuthGuard (auth.guard.ts):
   - Protect authenticated routes
   - Redirect to /login if not authenticated
   - Check token validity

2. GuestGuard (guest.guard.ts):
   - Prevent authenticated users from accessing login/register pages
   - Redirect to /dashboard if already authenticated

Apply guards to routes in app.routes.ts:
- Login, Register: use GuestGuard
- Dashboard, Emails, Tasks, Bills, Calendar, Settings: use AuthGuard
```

---

### **PROMPT 5: Login Component**

```
Create a login component (login.component.ts) with Angular Material:

1. Form with:
   - Email input (required, email validation)
   - Password input (required, min 8 characters)
   - "Remember me" checkbox
   - "Sign In" button
   - "Sign in with Google" button (styled with Google branding)
   - "Don't have an account? Register" link
   - "Forgot password?" link

2. Features:
   - Form validation with error messages
   - Loading spinner during authentication
   - Error handling (display API errors)
   - Redirect to /dashboard on success
   - Google OAuth button navigates to backend OAuth URL

3. Styling:
   - Modern, clean design with Angular Material
   - Responsive layout
   - Gmail-inspired color scheme (blue/white)

Template should use:
- mat-card for container
- mat-form-field for inputs
- mat-button for actions
- mat-progress-spinner for loading
- mat-error for validation messages
```

---

### **PROMPT 6: Register Component**

```
Create a registration component (register.component.ts):

1. Form with:
   - Email (required, email validation)
   - Password (required, min 8 chars, strength indicator)
   - Confirm Password (must match)
   - First Name (required)
   - Last Name (required)
   - Timezone (dropdown with major timezones)
   - "Create Account" button
   - "Already have an account? Login" link

2. Features:
   - Real-time validation
   - Password strength meter
   - Auto-login after successful registration
   - Redirect to /dashboard
   - Error handling

3. Use Angular Material components similar to login page
```

---

### **PROMPT 7: OAuth Redirect Handler Component**

```
Create oauth-redirect.component.ts:

1. Purpose:
   - Handle redirect from backend after Google OAuth
   - Extract token and refreshToken from URL query params
   - Store tokens using AuthService
   - Redirect to /dashboard

2. Implementation:
   - Use ActivatedRoute to get query params
   - Call authService.handleOAuthCallback(token, refreshToken)
   - Show loading spinner while processing
   - Handle errors (redirect to login with error message)

Route: /oauth2/redirect

This component should be minimal (no UI except loading spinner).
```

---

### **PROMPT 8: Main Layout Component**

```
Create app layout with Angular Material:

1. Components:
   - Sidebar navigation (mat-sidenav)
   - Top toolbar (mat-toolbar) with:
     - App logo/title
     - Search bar
     - Notifications icon
     - User menu (avatar + dropdown)
   - Main content area (router-outlet)

2. Sidebar Menu Items:
   - Dashboard (icon: dashboard)
   - Emails (icon: email, badge with unread count)
   - Tasks (icon: check_circle, badge with pending count)
   - Bills (icon: receipt, badge with unpaid count)
   - Calendar (icon: event)
   - Settings (icon: settings)
   - Logout (icon: exit_to_app)

3. User Menu Dropdown:
   - Profile picture
   - User name and email
   - "Profile" option
   - "Settings" option
   - "Logout" option

4. Responsive:
   - Mobile: collapsible sidebar
   - Desktop: persistent sidebar

Use Angular Material: mat-sidenav, mat-toolbar, mat-list, mat-menu, mat-icon, mat-badge
```

---

### **PROMPT 9: Dashboard Component**

```
Create dashboard component (dashboard.component.ts):

1. Fetch data from GET /api/emails/dashboard

2. Display cards with statistics:
   - Total Emails (mat-card with number + icon)
   - Unread Emails (blue color)
   - High Priority Emails (red color)
   - Pending Tasks (orange color)
   - Unpaid Bills (yellow color)
   - Upcoming Events (green color)

3. Sections:
   - Recent Emails (list with subject, sender, date)
   - Urgent Tasks (list with title, due date, status)
   - Upcoming Bills (list with vendor, amount, due date)
   - Today's Events (list with title, time, location)

4. Each item clickable (navigate to detail view)

5. Use Angular Material:
   - mat-card for stat cards
   - mat-grid-list for responsive layout
   - mat-list for data lists
   - mat-chip for status badges

6. Add loading skeletons while fetching data
```

---

### **PROMPT 10: Email List Component**

```
Create emails list component:

1. Features:
   - Fetch emails: GET /api/emails (paginated)
   - Display in Gmail-like list:
     - Checkbox for selection
     - Star icon (toggle starred)
     - Sender name
     - Subject (truncated)
     - Snippet/preview
     - Date/time
     - Priority badge (high/medium/low)
     - Unread indicator (bold text)
   - Pagination controls
   - Search/filter bar
   - Bulk actions toolbar (delete, mark as read, archive)

2. Actions per email:
   - Click to view detail
   - Star/unstar
   - Mark as read/unread
   - Archive
   - Delete

3. Use:
   - mat-table or mat-list
   - mat-checkbox for selection
   - mat-icon for actions
   - mat-paginator
   - mat-chip for priority badges

4. API calls:
   - GET /api/emails?page=0&size=20
   - DELETE /api/emails/{id}
```

---

### **PROMPT 11: Email Detail Component**

```
Create email detail component:

1. Route: /emails/:id

2. Fetch: GET /api/emails/{id}

3. Display:
   - Header:
     - Subject
     - From (name + email)
     - To (name + email)
     - Date/time
     - Priority badge
     - Action buttons (reply, forward, delete, archive, star)
   - AI Analysis section (collapsible mat-expansion-panel):
     - Importance score
     - Urgency score
     - Sentiment
     - Topic
     - AI Summary
     - Suggested Reply
   - Email Body (formatted HTML)
   - Attachments list (if any)
   - Related Items:
     - Extracted Tasks
     - Extracted Bills
     - Extracted Calendar Events

4. Actions:
   - Reply (opens draft composer)
   - Forward
   - Delete (confirm dialog)
   - Archive
   - Star/Unstar

Use Angular Material components throughout.
```

---

### **PROMPT 12: Services for API Integration**

```
Create Angular services for each API module:

1. EmailService (email.service.ts):
   - getEmails(page, size): Observable<Page<Email>>
   - getEmailById(id): Observable<Email>
   - getDashboard(): Observable<DashboardSummary>
   - deleteEmail(id): Observable<void>
   - markAsRead(id): Observable<void>
   - toggleStar(id): Observable<void>
   - archiveEmail(id): Observable<void>

2. TaskService (task.service.ts):
   - getTasks(page, size): Observable<Page<Task>>
   - getTaskById(id): Observable<Task>
   - createTask(task): Observable<Task>
   - updateTask(id, task): Observable<void>
   - completeTask(id): Observable<void>
   - deleteTask(id): Observable<void>

3. BillService (bill.service.ts):
   - getBills(page, size): Observable<Page<Bill>>
   - getBillById(id): Observable<Bill>
   - markAsPaid(id): Observable<void>
   - deleteBill(id): Observable<void>

4. CalendarEventService (calendar.service.ts):
   - getEvents(page, size): Observable<Page<CalendarEvent>>
   - getEventById(id): Observable<CalendarEvent>
   - getUpcomingEvents(days): Observable<CalendarEvent[]>
   - cancelEvent(id): Observable<void>

All services should:
- Use HttpClient
- Include proper error handling
- Return typed Observables
- Handle loading states
```

---

### **PROMPT 13: Task Management Component**

```
Create tasks component with:

1. List view:
   - Filter by status (pending, in-progress, completed)
   - Sort by due date, priority
   - Display: title, due date, priority, status
   - Overdue tasks highlighted in red
   - Pagination

2. Actions:
   - Create new task (dialog)
   - Edit task (dialog)
   - Mark complete (checkbox)
   - Delete task (confirm)

3. Task form dialog:
   - Title (required)
   - Description
   - Due date (mat-datepicker)
   - Priority (dropdown: high/medium/low)
   - Status (dropdown: pending/in-progress/completed)
   - Estimated time
   - Tags (mat-chip-list)

4. Use Angular Material:
   - mat-table
   - mat-dialog for forms
   - mat-datepicker
   - mat-select
   - mat-chip

API: GET/POST/PUT/DELETE /api/tasks
```

---

### **PROMPT 14: Bill Management Component**

```
Create bills component:

1. List view:
   - Filter by status (paid/unpaid)
   - Display: vendor, amount, currency, due date, status
   - Overdue bills highlighted
   - Total unpaid amount summary

2. Actions:
   - Create bill (dialog)
   - Edit bill (dialog)
   - Mark as paid (with confirmation)
   - Delete bill

3. Bill form dialog:
   - Vendor (required)
   - Amount (required, number)
   - Currency (dropdown)
   - Due date (datepicker)
   - Issue date (datepicker)
   - Invoice number
   - Category (dropdown)
   - Description
   - Recurring (checkbox)
   - Recurring period (if recurring)

4. Dashboard cards:
   - Total unpaid
   - Overdue bills
   - This month total
   - Upcoming bills (next 7 days)

Use mat-table, mat-dialog, mat-datepicker, mat-slide-toggle
```

---

### **PROMPT 15: Calendar Component**

```
Create calendar view component:

1. Display:
   - Month/week/day views (use @angular/material or full-calendar library)
   - Events from GET /api/calendar-events
   - Color-coded by type or priority

2. Event details on click:
   - Title, description
   - Start/end time
   - Location (with link if virtual meeting)
   - Attendees
   - Organizer
   - Status

3. Actions:
   - Create event (dialog)
   - Edit event (dialog)
   - Cancel event
   - Delete event

4. Event form:
   - Title (required)
   - Description
   - Start date/time (mat-datepicker)
   - End date/time
   - All-day toggle
   - Location (text + location type dropdown)
   - Meeting link (URL)
   - Attendees (chip list)
   - Reminder (minutes before)

Consider using FullCalendar library or Angular Material date components.
```

---

### **PROMPT 16: User Settings Component**

```
Create settings component with tabs:

1. Profile Tab:
   - Display current user info
   - Edit: firstName, lastName, profilePictureUrl
   - Change password (if local auth)
   - API: GET/PUT /api/user/profile

2. Preferences Tab:
   - Timezone (dropdown)
   - Email notifications (toggle)
   - Push notifications (toggle)
   - Daily digest (toggle)
   - Digest frequency (dropdown: daily/weekly)
   - API: GET/PUT /api/user/settings

3. Subscription Tab:
   - Display current plan (FREE/ENTRY/MID/HIGH/ENTERPRISE)
   - Plan features comparison
   - Upgrade button (future implementation)

4. Connected Accounts Tab:
   - Show Google account connection status
   - Gmail access token status
   - Reconnect button if expired

Use mat-tabs, mat-form-field, mat-slide-toggle, mat-select
```

---

### **PROMPT 17: Shared Components & Pipes**

```
Create reusable components and pipes:

1. LoadingSpinnerComponent:
   - Centered mat-progress-spinner
   - Optional message text

2. ErrorMessageComponent:
   - Display error with icon
   - Retry button
   - Input: error message, retry callback

3. ConfirmDialogComponent:
   - Generic confirmation dialog
   - Inputs: title, message, confirmText, cancelText
   - Returns boolean

4. Pipes:
   - RelativeDatePipe: converts dates to "2 hours ago", "yesterday", etc.
   - TruncatePipe: truncate long text with ellipsis
   - PriorityColorPipe: return color based on priority
   - CurrencyFormatterPipe: format amounts with currency symbol

5. EmptyStateComponent:
   - Display when no data
   - Icon, message, action button
   - Example: "No emails yet. Start by connecting your Gmail account."
```

---

### **PROMPT 18: Routing Configuration**

```
Configure app.routes.ts with these routes:

1. Public routes (GuestGuard):
   - '' → redirect to /login
   - 'login' → LoginComponent
   - 'register' → RegisterComponent
   - 'oauth2/redirect' → OAuthRedirectComponent

2. Protected routes (AuthGuard, MainLayoutComponent wrapper):
   - 'dashboard' → DashboardComponent
   - 'emails' → EmailListComponent
   - 'emails/:id' → EmailDetailComponent
   - 'tasks' → TaskListComponent
   - 'bills' → BillListComponent
   - 'calendar' → CalendarComponent
   - 'settings' → SettingsComponent

3. Wildcard:
   - '**' → NotFoundComponent (404 page)

Enable preloading strategy for better performance.
Use lazy loading for feature modules if needed.
```

---

### **PROMPT 19: Styling & Theming**

```
Configure Angular Material theme:

1. Create custom theme (styles.scss):
   - Primary color: Gmail blue (#1a73e8)
   - Accent color: Orange (#f57c00)
   - Warn color: Red (#d93025)
   - Light theme

2. Global styles:
   - Consistent spacing (8px base)
   - Card shadows
   - Hover effects
   - Transition animations
   - Responsive breakpoints

3. Component-specific styles:
   - Email list item hover effect
   - Priority badge colors (high: red, medium: orange, low: gray)
   - Status chip colors
   - Loading skeleton styles

4. Typography:
   - Use Material Design typography
   - Consistent font sizes and weights

5. Responsive design:
   - Mobile-first approach
   - Breakpoints: mobile (<600px), tablet (600-960px), desktop (>960px)
```

---

### **PROMPT 20: Testing Setup**

```
Set up testing for key components:

1. AuthService tests:
   - Test login, register, logout
   - Test token storage/retrieval
   - Test token refresh logic
   - Mock HttpClient

2. LoginComponent tests:
   - Test form validation
   - Test successful login flow
   - Test error handling
   - Mock AuthService

3. JWT Interceptor tests:
   - Test token injection
   - Test 401 handling and refresh
   - Mock HttpClient

4. AuthGuard tests:
   - Test authenticated access
   - Test redirect when not authenticated

5. Email service tests:
   - Test API calls
   - Test error handling
   - Mock HTTP responses

Use Jasmine + Karma (Angular default) or Jest.
```

---

## 🧪 Testing Your Backend

### Quick API Tests (Use Postman or curl):

**1. Register a user:**
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test1234!",
    "firstName": "Test",
    "lastName": "User",
    "timezone": "UTC"
  }'
```

**2. Login:**
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test1234!"
  }'
```

**3. Access protected endpoint:**
```bash
curl http://localhost:8080/api/emails/dashboard \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**4. Test Google OAuth:**
Open browser: `http://localhost:8080/oauth2/authorization/google`

---

## 🔐 Google OAuth Setup

Before testing OAuth, configure Google Cloud Console:

1. Go to https://console.cloud.google.com/
2. Create a new project or select existing
3. Enable Google+ API
4. Go to "Credentials"
5. Create OAuth 2.0 Client ID:
   - Application type: Web application
   - Authorized redirect URIs: `http://localhost:8080/login/oauth2/code/google`
6. Copy Client ID and Client Secret
7. Update `.env`:
   ```
   GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=your-client-secret
   ```
8. Restart backend

---

## 📁 Recommended Frontend Folder Structure

```
src/
├── app/
│   ├── core/
│   │   ├── guards/
│   │   │   ├── auth.guard.ts
│   │   │   └── guest.guard.ts
│   │   ├── interceptors/
│   │   │   └── jwt.interceptor.ts
│   │   ├── services/
│   │   │   ├── auth.service.ts
│   │   │   ├── email.service.ts
│   │   │   ├── task.service.ts
│   │   │   ├── bill.service.ts
│   │   │   └── calendar.service.ts
│   │   └── models/
│   │       ├── user.model.ts
│   │       ├── email.model.ts
│   │       ├── task.model.ts
│   │       ├── bill.model.ts
│   │       └── calendar-event.model.ts
│   ├── features/
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   └── oauth-redirect/
│   │   ├── dashboard/
│   │   ├── emails/
│   │   │   ├── email-list/
│   │   │   └── email-detail/
│   │   ├── tasks/
│   │   ├── bills/
│   │   ├── calendar/
│   │   └── settings/
│   ├── shared/
│   │   ├── components/
│   │   │   ├── loading-spinner/
│   │   │   ├── error-message/
│   │   │   ├── confirm-dialog/
│   │   │   └── empty-state/
│   │   ├── pipes/
│   │   │   ├── relative-date.pipe.ts
│   │   │   ├── truncate.pipe.ts
│   │   │   └── priority-color.pipe.ts
│   │   └── directives/
│   ├── layout/
│   │   ├── main-layout/
│   │   ├── sidebar/
│   │   └── toolbar/
│   └── app.routes.ts
├── environments/
│   ├── environment.ts
│   └── environment.development.ts
└── styles.scss
```

---

## 🎯 Development Order

Follow this sequence for best results:

1. **Phase 1 - Authentication (Week 1)**
   - Prompts 1-3: Setup, Auth Service, Interceptor
   - Prompts 4-7: Guards, Login, Register, OAuth Redirect
   - Test: Complete auth flow

2. **Phase 2 - Layout & Dashboard (Week 1-2)**
   - Prompts 8-9: Main Layout, Dashboard
   - Prompt 17: Shared components
   - Test: Navigation and dashboard display

3. **Phase 3 - Email Management (Week 2)**
   - Prompts 10-11: Email list and detail
   - Prompt 12: API services
   - Test: View and interact with emails

4. **Phase 4 - Task/Bill/Calendar (Week 3)**
   - Prompts 13-15: Tasks, Bills, Calendar
   - Test: CRUD operations for each

5. **Phase 5 - Settings & Polish (Week 4)**
   - Prompt 16: User settings
   - Prompt 18: Final routing
   - Prompt 19: Theming and styling
   - Prompt 20: Testing
   - Bug fixes and optimization

---

## ✅ Backend API Reference

**Base URL:** `http://localhost:8080`

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login with email/password
- `POST /api/auth/refresh` - Refresh JWT token
- `GET /oauth2/authorization/google` - Initiate Google OAuth

### Email Endpoints
- `GET /api/emails` - List emails (paginated)
- `GET /api/emails/{id}` - Get email by ID
- `GET /api/emails/dashboard` - Get dashboard summary
- `DELETE /api/emails/{id}` - Delete email

### Task Endpoints
- `GET /api/tasks` - List tasks
- `GET /api/tasks/overdue` - Get overdue tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/{id}` - Update task
- `PATCH /api/tasks/{id}/complete` - Mark task complete
- `DELETE /api/tasks/{id}` - Delete task

### Bill Endpoints
- `GET /api/bills` - List bills
- `GET /api/bills/upcoming` - Get upcoming bills
- `POST /api/bills` - Create bill
- `PUT /api/bills/{id}` - Update bill
- `PATCH /api/bills/{id}/paid` - Mark bill as paid
- `DELETE /api/bills/{id}` - Delete bill

### Calendar Endpoints
- `GET /api/calendar-events` - List events
- `GET /api/calendar-events/upcoming` - Get upcoming events
- `POST /api/calendar-events` - Create event
- `PUT /api/calendar-events/{id}` - Update event
- `PATCH /api/calendar-events/{id}/cancel` - Cancel event
- `DELETE /api/calendar-events/{id}` - Delete event

### User Endpoints
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/settings` - Update user settings

---

## 📝 Notes

- All protected endpoints require `Authorization: Bearer <token>` header
- Token expires in 24 hours (86400000 ms)
- Refresh token valid for 7 days
- Backend handles CORS for http://localhost:4200
- Swagger UI available at: http://localhost:8080/swagger-ui.html

---

**Good luck building your frontend! 🚀**
