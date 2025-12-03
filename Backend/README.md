# Gmail Inbox Manager - Backend API

Complete Spring Boot backend for AI-powered email management with n8n integration.

## 🚀 Architecture Overview

**5-Layer Architecture:**
1. **Data Pulling** - n8n + Gmail API
2. **Preprocessing** - AI categorization
3. **AI Reasoning** - OpenAI/Claude extraction
4. **Automation** - Spring Boot backend (this project)
5. **Client Output** - Angular dashboard

## 📦 Technology Stack

- **Framework:** Spring Boot 4.0.0
- **Language:** Java 17
- **Database:** MySQL 8.0+
- **Security:** Spring Security + JWT + OAuth2
- **ORM:** Hibernate/JPA
- **Build Tool:** Maven
- **Documentation:** SpringDoc OpenAPI 3

## 🏗️ Project Structure

```
Backend/src/main/java/
├── config/                    # Configuration classes
│   ├── AppConfig.java
│   ├── SecurityConfig.java
│   ├── CorsConfig.java
│   ├── AsyncConfig.java
│   ├── CacheConfig.java
│   └── OpenApiConfig.java
├── controller/                # REST controllers
│   ├── AuthController.java
│   ├── WebhookController.java
│   ├── EmailController.java
│   ├── TaskController.java
│   ├── BillController.java
│   ├── CalendarEventController.java
│   └── UserController.java
├── dto/                       # Data Transfer Objects
│   ├── request/
│   └── response/
├── entities/                  # JPA entities
│   ├── User.java
│   ├── Email.java
│   ├── Task.java
│   ├── Bill.java
│   ├── CalendarEvent.java
│   └── ...
├── repository/               # Spring Data repositories
├── services/                 # Business logic
│   └── impl/
├── security/                 # Security components
│   ├── jwt/
│   └── oauth2/
├── exception/                # Exception handling
└── util/                     # Utility classes
```

## 🔧 Installation & Setup

### Prerequisites

- Java 17 or higher
- MySQL 8.0+
- Maven 3.6+
- n8n instance (for webhook integration)

### 1. Clone & Navigate

```bash
cd Backend
```

### 2. Database Setup

Create MySQL database:

```sql
CREATE DATABASE gmail_inbox_manager CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 3. Environment Configuration

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Update `.env` with your credentials:

```env
DB_USERNAME=root
DB_PASSWORD=your-password

JWT_SECRET=your-256-bit-secret-key

GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

N8N_WEBHOOK_SECRET=your-webhook-secret
N8N_BASE_URL=http://localhost:5678

FRONTEND_URL=http://localhost:4200
```

### 4. Build & Run

**Development mode:**

```bash
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

**Production mode:**

```bash
mvn clean package
java -jar target/backend-0.0.1-SNAPSHOT.jar --spring.profiles.active=prod
```

## 🔐 Authentication

### JWT Authentication

**Register:**
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "John Doe"
}
```

**Login:**
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "refreshToken": "eyJhbGciOiJIUzUxMiJ9...",
  "email": "user@example.com",
  "name": "John Doe"
}
```

### Google OAuth2

Navigate to:
```
http://localhost:8080/oauth2/authorization/google
```

After successful authentication, you'll be redirected to:
```
http://localhost:4200/oauth2/redirect?token=xxx&refreshToken=yyy
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login with credentials
- `GET /api/auth/profile` - Get user profile (JWT required)

### Webhooks (n8n Integration)
- `POST /api/webhooks/n8n/process` - Unified webhook endpoint

### Emails
- `GET /api/emails` - List emails (paginated)
- `GET /api/emails/{id}` - Get email by ID
- `GET /api/emails/dashboard` - Dashboard summary
- `DELETE /api/emails/{id}` - Delete email

### Tasks
- `GET /api/tasks` - List tasks
- `GET /api/tasks/overdue` - Get overdue tasks
- `POST /api/tasks` - Create task
- `PATCH /api/tasks/{id}/complete` - Mark complete

### Bills
- `GET /api/bills` - List bills
- `GET /api/bills/upcoming` - Upcoming bills
- `POST /api/bills` - Create bill
- `PATCH /api/bills/{id}/paid` - Mark as paid

### Calendar Events
- `GET /api/calendar-events` - List events
- `GET /api/calendar-events/upcoming` - Upcoming events
- `POST /api/calendar-events` - Create event

### User Settings
- `GET /api/user/profile` - Get profile
- `PUT /api/user/settings` - Update settings

## 🔌 n8n Webhook Integration

### Security

Webhooks use HMAC-SHA256 signature validation:

**Required Headers:**
- `X-N8N-Signature` - HMAC signature of payload
- `X-N8N-Secret-Token` - Secret token

### Payload Format

```json
{
  "eventType": "EMAIL_PROCESSED",
  "emailData": {
    "messageId": "msg123",
    "subject": "Project Update",
    "from": "sender@example.com",
    "to": "user@example.com",
    "receivedAt": "2024-01-15T10:30:00Z",
    "body": "Email content...",
    "importance": 4,
    "urgency": 3,
    "sentiment": "neutral"
  },
  "extractedTasks": [...],
  "extractedBills": [...],
  "extractedCalendarEvents": [...]
}
```

**Event Types:**
- `EMAIL_PROCESSED`
- `TASK_EXTRACTED`
- `BILL_EXTRACTED`
- `CALENDAR_EVENT_EXTRACTED`

### Testing Webhooks

```bash
# Generate signature
echo -n '{"eventType":"EMAIL_PROCESSED",...}' | openssl dgst -sha256 -hmac "your-webhook-secret" | awk '{print $2}'

# Send request
curl -X POST http://localhost:8080/api/webhooks/n8n/process \
  -H "Content-Type: application/json" \
  -H "X-N8N-Signature: <generated-signature>" \
  -H "X-N8N-Secret-Token: your-webhook-secret" \
  -d @webhook-payload.json
```

## 📊 Database Schema

**Core Entities:**
- `users` - User accounts with OAuth tokens
- `user_settings` - User preferences
- `subscriptions` - Subscription plans
- `emails` - Email messages with AI analysis
- `tasks` - Extracted tasks
- `bills` - Extracted bills
- `calendar_events` - Extracted events
- `draft_replies` - AI-generated responses
- `follow_ups` - Reminders
- `webhook_events` - Webhook audit logs

## 🛡️ Security Features

- JWT token-based authentication
- Google OAuth2 integration
- HMAC-SHA256 webhook validation
- Password hashing with BCrypt
- CORS configuration
- SQL injection prevention (JPA)
- XSS protection

## 📈 Monitoring

**Actuator Endpoints:**
- `/actuator/health` - Health check
- `/actuator/info` - Application info
- `/actuator/metrics` - Metrics
- `/actuator/prometheus` - Prometheus metrics

**Swagger UI:**
- http://localhost:8080/swagger-ui.html

## 🔄 Development Workflow

1. **Add Feature:**
   - Create entity in `entities/`
   - Create repository in `repository/`
   - Create service in `services/` & `services/impl/`
   - Create controller in `controller/`
   - Add DTOs in `dto/request/` & `dto/response/`

2. **Test Endpoint:**
   - Use Swagger UI
   - Or Postman/curl

3. **Database Migration:**
   - Update entity annotations
   - Run application (ddl-auto=update in dev)
   - For production: Use Flyway/Liquibase

## ⚙️ Configuration Profiles

**Development (`application-dev.yml`):**
- Port 8080
- MySQL localhost
- Detailed logging
- `ddl-auto: update`

**Production (`application-prod.yml`):**
- Configurable port
- External MySQL
- Minimal logging
- `ddl-auto: validate`

## 🐛 Troubleshooting

**Database connection failed:**
```bash
# Check MySQL is running
mysql -u root -p

# Verify credentials in .env
```

**JWT token invalid:**
```bash
# Regenerate JWT_SECRET (256-bit minimum)
openssl rand -base64 32
```

**Webhook signature mismatch:**
```bash
# Ensure N8N_WEBHOOK_SECRET matches n8n configuration
# Verify payload is sent as raw JSON
```

**OAuth2 redirect failed:**
```bash
# Verify Google OAuth credentials
# Check redirect URI: http://localhost:8080/api/auth/oauth2/callback/google
```

## 📝 License

Copyright © 2024 Gmail Inbox Manager

## 🤝 Support

For issues or questions:
- Check `N8N_WEBHOOK_GUIDE.md` for webhook integration
- Review `ARCHITECTURE.md` for system design
- Check application logs in `logs/application.log`
