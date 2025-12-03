# n8n Webhook Integration Guide

## Overview
This backend receives processed email data from n8n workflows via secure webhooks.

## Webhook Endpoints

### 1. Email Processing Endpoint
**URL:** `POST /api/webhooks/n8n/email-processed`

**Purpose:** Receives AI-processed email data with categorization and extraction results

**Headers:**
- `Content-Type: application/json`
- `X-N8N-Secret-Token: your-secret-token`
- `X-N8N-Signature: hmac-sha256-signature`

**Request Body:**
```json
{
  "userId": "550e8400-e29b-41d4-a716-446655440000",
  "emailId": "18b4c8f2a0e1234567",
  "gmailMessageId": "<CABc123@mail.gmail.com>",
  "subject": "Q4 Project Deadline",
  "body": "The project needs to be completed by Dec 15...",
  "sender": "manager@company.com",
  "senderName": "John Manager",
  "receivedAt": "2025-12-02T10:30:00Z",
  "hasAttachments": true,
  "attachmentCount": 2,
  "category": {
    "importance": 8.5,
    "urgency": 7.2,
    "sentiment": "neutral",
    "topic": "project_deadline",
    "intent": "request",
    "relationship": "manager"
  },
  "aiAnalysis": {
    "summary": "Manager requesting project completion by Dec 15",
    "suggestedReply": "Acknowledged. I will prioritize this...",
    "priority": "high",
    "actionRequired": true,
    "confidenceScore": 0.92
  }
}
```

### 2. Task Extraction Endpoint
**URL:** `POST /api/webhooks/n8n/task-extracted`

**Purpose:** Stores tasks extracted from emails by AI

**Request Body:**
```json
{
  "userId": "550e8400-e29b-41d4-a716-446655440000",
  "emailId": "18b4c8f2a0e1234567",
  "tasks": [
    {
      "title": "Complete Q4 project report",
      "description": "Finalize all sections and submit",
      "dueDate": "2025-12-15T17:00:00Z",
      "priority": "high",
      "status": "pending",
      "estimatedTime": "4 hours",
      "tags": ["project", "deadline", "report"]
    },
    {
      "title": "Review budget proposal",
      "description": "Check numbers and provide feedback",
      "dueDate": "2025-12-10T12:00:00Z",
      "priority": "medium",
      "status": "pending",
      "estimatedTime": "1 hour",
      "tags": ["review", "budget"]
    }
  ]
}
```

### 3. Bill Extraction Endpoint
**URL:** `POST /api/webhooks/n8n/bill-extracted`

**Purpose:** Stores billing information extracted from invoices

**Request Body:**
```json
{
  "userId": "550e8400-e29b-41d4-a716-446655440000",
  "emailId": "18b4c8f2a0e1234567",
  "bills": [
    {
      "vendor": "Amazon Web Services",
      "amount": 125.50,
      "currency": "USD",
      "dueDate": "2025-12-15",
      "issueDate": "2025-12-01",
      "invoiceNumber": "INV-2025-001234",
      "status": "unpaid",
      "category": "cloud_services",
      "paymentMethod": "credit_card",
      "description": "Monthly cloud hosting fees",
      "recurring": true,
      "recurringPeriod": "monthly"
    }
  ]
}
```

### 4. Calendar Event Extraction Endpoint
**URL:** `POST /api/webhooks/n8n/calendar-event-extracted`

**Purpose:** Stores calendar events extracted from meeting invitations

**Request Body:**
```json
{
  "userId": "550e8400-e29b-41d4-a716-446655440000",
  "emailId": "18b4c8f2a0e1234567",
  "events": [
    {
      "title": "Q4 Planning Meeting",
      "description": "Discuss Q4 objectives and timeline",
      "startTime": "2025-12-05T14:00:00Z",
      "endTime": "2025-12-05T15:30:00Z",
      "location": "Conference Room A",
      "locationType": "physical",
      "attendees": [
        "john@company.com",
        "sarah@company.com",
        "mike@company.com"
      ],
      "organizer": "manager@company.com",
      "isAllDay": false,
      "reminderMinutes": 15,
      "meetingLink": "https://zoom.us/j/123456789",
      "status": "confirmed"
    }
  ]
}
```

## Security Implementation

### 1. Shared Secret Token
```java
// Validate token in request header
String token = request.getHeader("X-N8N-Secret-Token");
if (!n8nSecretToken.equals(token)) {
    throw new N8nWebhookValidationException("Invalid token");
}
```

### 2. HMAC Signature Verification
```java
// Verify HMAC-SHA256 signature
String signature = request.getHeader("X-N8N-Signature");
String payload = readRequestBody(request);
String expectedSignature = calculateHMAC(payload, n8nWebhookSecret);
if (!signature.equals(expectedSignature)) {
    throw new N8nWebhookValidationException("Invalid signature");
}
```

### 3. Timestamp Validation (Prevent Replay Attacks)
```java
// Check request timestamp
Long timestamp = Long.parseLong(request.getHeader("X-N8N-Timestamp"));
Long currentTime = System.currentTimeMillis() / 1000;
if (Math.abs(currentTime - timestamp) > 300) { // 5 minutes
    throw new N8nWebhookValidationException("Request expired");
}
```

## n8n Workflow Configuration

### HTTP Request Node Settings
```javascript
{
  "method": "POST",
  "url": "https://your-backend-url.com/api/webhooks/n8n/email-processed",
  "authentication": "headerAuth",
  "headerAuth": {
    "name": "X-N8N-Secret-Token",
    "value": "={{$env.N8N_WEBHOOK_SECRET}}"
  },
  "options": {
    "timeout": 30000,
    "retry": {
      "maxTries": 3,
      "waitBetweenRetries": 1000
    }
  }
}
```

### Error Handling in n8n
```javascript
// Add error handling node
if (error) {
  // Log to monitoring system
  // Retry with exponential backoff
  // Send alert to admin
}
```

## Response Format

### Success Response (200 OK)
```json
{
  "success": true,
  "message": "Email processed successfully",
  "data": {
    "emailId": "18b4c8f2a0e1234567",
    "tasksCreated": 2,
    "billsCreated": 1,
    "eventsCreated": 1,
    "processedAt": "2025-12-02T10:35:22Z"
  }
}
```

### Error Response (400/401/500)
```json
{
  "success": false,
  "message": "Invalid webhook signature",
  "error": "N8nWebhookValidationException",
  "timestamp": "2025-12-02T10:35:22Z"
}
```

## Environment Variables

Add to `.env`:
```env
# n8n Webhook Configuration
N8N_WEBHOOK_SECRET=your-super-secret-webhook-key-here
N8N_WEBHOOK_TOKEN=your-authentication-token-here
N8N_WEBHOOK_ENABLED=true
N8N_ALLOWED_IPS=203.0.113.0,203.0.113.1  # Optional IP whitelist
```

## Testing Webhooks

### Using cURL
```bash
curl -X POST http://localhost:8080/api/webhooks/n8n/email-processed \
  -H "Content-Type: application/json" \
  -H "X-N8N-Secret-Token: your-secret-token" \
  -d '{
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "emailId": "test123",
    "subject": "Test Email",
    "body": "Testing webhook integration",
    "sender": "test@example.com",
    "senderName": "Test User",
    "receivedAt": "2025-12-02T10:30:00Z",
    "category": {
      "importance": 5.0,
      "urgency": 5.0,
      "sentiment": "neutral",
      "topic": "test",
      "intent": "informational"
    }
  }'
```

## Monitoring & Logging

### Key Metrics to Track
- Webhook success rate
- Average processing time
- Failed webhook attempts
- Invalid signature attempts
- Queue depth (if using async processing)

### Logging Example
```java
log.info("n8n webhook received: emailId={}, userId={}", emailId, userId);
log.error("n8n webhook validation failed: reason={}", reason);
```

## Async Processing

Webhooks should be processed asynchronously to avoid timeout:

```java
@Async
public CompletableFuture<Void> processEmailWebhook(EmailWebhookRequest request) {
    // Process in background
    // Return immediately to n8n
}
```

## Rate Limiting

Implement rate limiting to prevent abuse:
- Max 100 requests per minute per user
- Max 1000 requests per hour per user

## Deployment Checklist

- [ ] Configure webhook secrets in production
- [ ] Set up SSL/TLS certificates
- [ ] Enable HTTPS for all webhook endpoints
- [ ] Configure firewall rules (IP whitelist if needed)
- [ ] Set up monitoring and alerts
- [ ] Test webhook endpoints with sample payloads
- [ ] Document webhook URLs for n8n configuration
- [ ] Enable request logging for debugging
- [ ] Configure retry logic and timeouts
- [ ] Set up dead letter queue for failed webhooks
