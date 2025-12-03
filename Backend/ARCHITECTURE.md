# Gmail Inbox Manager - Backend Architecture

## Package Structure

```
org.storageservice.backend/
├── BackendApplication.java
├── config/                         # Application configuration
│   ├── AppConfig.java
│   ├── SecurityConfig.java
│   ├── CorsConfig.java
│   ├── WebMvcConfig.java
│   ├── AsyncConfig.java
│   ├── CacheConfig.java
│   ├── OpenApiConfig.java
│   └── N8nWebhookConfig.java      # n8n webhook authentication
├── controller/                     # REST API endpoints
│   ├── AuthController.java
│   ├── WebhookController.java      # ⚡ Unified n8n webhook receiver
│   ├── EmailController.java        # Email management + Dashboard summary
│   ├── TaskController.java
│   ├── BillController.java
│   ├── CalendarEventController.java
│   └── UserController.java         # User profile + settings
├── dto/
│   ├── request/                    # Incoming DTOs
│   │   ├── N8nWebhookRequest.java         # ⚡ Unified webhook envelope from n8n
│   │   ├── ExtractedTaskDto.java          # Task data structure
│   │   ├── ExtractedBillDto.java          # Bill data structure
│   │   ├── ExtractedCalendarEventDto.java # Calendar event data structure
│   │   ├── UserRegistrationRequest.java
│   │   ├── LoginRequest.java
│   │   └── UserSettingsUpdateRequest.java
│   └── response/                   # Outgoing DTOs
│       ├── EmailResponse.java
│       ├── DashboardSummaryResponse.java
│       ├── TaskResponse.java
│       ├── BillResponse.java
│       ├── CalendarEventResponse.java
│       ├── AnalyticsResponse.java
│       └── UserProfileResponse.java
├── entities/                       # JPA Entities
│   ├── User.java                   # Includes: googleAccessToken, googleRefreshToken, tokenExpiry
│   ├── UserSettings.java           # User preferences (notifications, timezone, email frequency)
│   ├── Email.java                  # Core email data with AI analysis embedded
│   ├── Task.java
│   ├── Bill.java
│   ├── CalendarEvent.java
│   ├── DraftReply.java
│   ├── FollowUp.java
│   ├── WebhookEvent.java           # ⚡ Webhook audit log for debugging
│   ├── Subscription.java
├── repository/                     # Spring Data JPA
│   ├── UserRepository.java
│   ├── UserSettingsRepository.java
│   ├── EmailRepository.java
│   ├── TaskRepository.java
│   ├── BillRepository.java
│   ├── CalendarEventRepository.java
│   ├── DraftReplyRepository.java
│   ├── FollowUpRepository.java
│   ├── WebhookEventRepository.java # ⚡ For webhook debugging
│   └── SubscriptionRepository.java
├── services/                       # Business logic interfaces
│   ├── UserService.java
│   ├── WebhookProcessingService.java  # ⚡ Unified webhook handler
│   ├── EmailService.java              # Email + dashboard operations
│   ├── TaskService.java
│   ├── BillService.java
│   ├── CalendarEventService.java
│   ├── DraftReplyService.java
│   ├── NotificationService.java
│   └── impl/                       # Implementations
│       ├── UserServiceImpl.java
│       ├── WebhookProcessingServiceImpl.java
│       ├── EmailServiceImpl.java
│       ├── TaskServiceImpl.java
│       ├── BillServiceImpl.java
│       ├── CalendarEventServiceImpl.java
│       ├── DraftReplyServiceImpl.java
│       └── NotificationServiceImpl.java
│       ├── NotificationServiceImpl.java
│       └── SubscriptionServiceImpl.java
├── security/
│   ├── jwt/                        # JWT authentication
│   │   ├── JwtTokenProvider.java
│   │   ├── JwtAuthenticationFilter.java
│   │   └── JwtAuthenticationEntryPoint.java
│   ├── oauth2/                     # Google OAuth2
│   │   ├── OAuth2SuccessHandler.java
│   │   ├── OAuth2FailureHandler.java
│   │   └── CustomOAuth2UserService.java
│   └── UserDetailsServiceImpl.java
├── exception/                      # Exception handling
│   ├── GlobalExceptionHandler.java
│   ├── ResourceNotFoundException.java
│   ├── UnauthorizedException.java
│   ├── InvalidSubscriptionException.java
│   ├── EmailProcessingException.java
│   ├── N8nWebhookValidationException.java
│   └── ApiResponse.java
└── util/                          # Utilities
    ├── DateTimeUtil.java
    ├── EmailValidator.java
    ├── PriorityCalculator.java
    └── N8nWebhookValidator.java   # ⚡ Webhook signature verification
```

## n8n Integration Points

## n8n Integration Points

### 🔗 Unified Webhook Endpoint

#### Single Webhook Receiver (Recommended)
```
POST /api/webhooks/n8n/process
Headers:
  - X-N8N-Signature: HMAC-SHA256 signature
  - X-N8N-Secret-Token: Authentication token
  - Content-Type: application/json

Unified Payload Envelope:
{
  "eventType": "EMAIL_PROCESSED",  // EMAIL_PROCESSED | TASK_EXTRACTED | BILL_EXTRACTED | CALENDAR_EVENT_EXTRACTED
  "userId": "550e8400-e29b-41d4-a716-446655440000",
  "timestamp": "2025-12-02T10:30:00Z",
  "email": {
    "emailId": "18b4c8f2a0e1234567",
    "gmailMessageId": "<CABc123@mail.gmail.com>",
    "subject": "Q4 Project Deadline",
    "body": "The project needs to be completed by Dec 15...",
    "sender": "manager@company.com",
    "senderName": "John Manager",
    "receivedAt": "2025-12-02T10:30:00Z",
    "importance": 8.5,
    "urgency": 7.2,
    "sentiment": "neutral",
    "topic": "project_deadline",
    "aiSummary": "Manager requesting project completion by Dec 15",
    "suggestedReply": "Acknowledged. I will prioritize this...",
    "priority": "high"
  },
  "extractedTasks": [
    {
      "title": "Complete Q4 project report",
      "description": "Finalize all sections and submit",
      "dueDate": "2025-12-15T17:00:00Z",
      "priority": "high",
      "estimatedTime": "4 hours"
    }
  ],
  "extractedBills": [
    {
      "vendor": "Amazon Web Services",
      "amount": 125.50,
      "currency": "USD",
      "dueDate": "2025-12-15",
      "invoiceNumber": "INV-2025-001234",
      "category": "cloud_services"
    }
  ],
  "extractedCalendarEvents": [
    {
      "title": "Q4 Planning Meeting",
      "description": "Discuss Q4 objectives and timeline",
      "startTime": "2025-12-05T14:00:00Z",
      "endTime": "2025-12-05T15:30:00Z",
      "location": "Conference Room A",
      "attendees": ["john@company.com", "sarah@company.com"]
    }
  ]
}
```

**Notes:**
- Single endpoint reduces complexity
- `eventType` determines processing logic
- Empty arrays for unused extraction types
- All email data + extractions in one payload
- Logged to `WebhookEvent` entity for debugging 🔐 Webhook Security

**Authentication Methods:**
1. **Shared Secret Token** - Header: `X-N8N-Secret-Token`
2. **HMAC Signature** - Header: `X-N8N-Signature`
3. **IP Whitelist** (optional) - Restrict to n8n server IPs

**Validation Flow:**
1. Verify signature/token
2. Check request timestamp (prevent replay attacks)
3. Validate payload schema
4. Process asynchronously

### 📊 Database Schema

**Key Tables:**
- `users` - User accounts with OAuth tokens
- `emails` - Processed email data
- `tasks` - Extracted tasks
- `bills` - Billing information
- `calendar_events` - Calendar events
- `email_categories` - Classification metadata
- `draft_replies` - AI-generated responses
- `follow_ups` - Reminders
- `email_analytics` - Performance metrics
- `subscriptions` - Subscription plans

### 🔄 n8n Workflow Architecture

```
Gmail API → n8n Workflow → AI Processing (OpenAI/Claude) → Backend Webhooks → Database
                                                                    ↓
                                                            Angular Dashboard
```

**n8n Workflow Steps:**
1. Gmail Trigger - Poll for new emails
2. OpenAI Node - Extract tasks/bills/events
### 📊 Database Schema

**Core Tables (MVP):**
- `users` - User accounts (includes: email, password, googleAccessToken, googleRefreshToken, tokenExpiry)
- `user_settings` - User preferences (timezone, notifications, email digest frequency)
- `emails` - Processed email data with embedded AI analysis
- `tasks` - Extracted tasks
- `bills` - Billing information
- `calendar_events` - Calendar events
- `draft_replies` - AI-generated responses
- `follow_ups` - Reminders
- `webhook_events` - Webhook audit log (eventType, payload, status, processedAt) ⚡
- `subscriptions` - Subscription plans

**Future/Optional Tables:**
- `email_categories` - Advanced email categorization (can be stored as JSON in Email entity for MVP)
- `email_analytics` - Aggregated analytics (can be computed on-demand for MVP)
      client:
        registration:
          google:
            client-id: ${GOOGLE_CLIENT_ID}
            client-secret: ${GOOGLE_CLIENT_SECRET}

app:
  security:
    jwt:
      secret: ${JWT_SECRET}
  n8n:
    webhook:
      secret: ${N8N_WEBHOOK_SECRET}
      signature-header: X-N8N-Signature
      token-header: X-N8N-Secret-Token
```

### .env (Not committed to Git)
```
JWT_SECRET=your-jwt-secret
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
N8N_WEBHOOK_SECRET=your-n8n-webhook-secret
DB_PASSWORD=your-db-password
```

## API Endpoints

### Public Endpoints
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/oauth2/google`

### Protected Endpoints (JWT Required)
- `GET /api/dashboard/summary`
- `GET /api/emails`
- `GET /api/tasks`
- `GET /api/bills`
- `GET /api/calendar-events`
- `GET /api/analytics/weekly`

### Webhook Endpoints (n8n Token Required)
- `POST /api/webhooks/n8n/email-processed` ⚡
- `POST /api/webhooks/n8n/task-extracted` ⚡
- `POST /api/webhooks/n8n/bill-extracted` ⚡
- `POST /api/webhooks/n8n/calendar-event-extracted` ⚡

## Next Steps

1. ✅ Package structure created
2. ⏳ Generate entity classes
3. ⏳ Create repositories
4. ⏳ Implement services
5. ⏳ Build controllers (including webhook endpoints)
### Protected Endpoints (JWT Required)
- `GET /api/emails/dashboard` - Dashboard summary with recent emails, tasks, bills
- `GET /api/emails` - List emails with pagination
- `GET /api/emails/{id}` - Get email details
- `GET /api/tasks` - List tasks
- `POST /api/tasks` - Create manual task
- `GET /api/bills` - List bills
- `GET /api/calendar-events` - List calendar events
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/settings` - Update user settings

### Webhook Endpoints (n8n Token Required)
- `POST /api/webhooks/n8n/process` ⚡ - Unified webhook receiver