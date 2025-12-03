# AI Gmail Inbox Manager - Complete Project Documentation

**Project Repository**: https://github.com/kusoyaji/GmailApp  
**Date**: December 3, 2025  
**Status**: Development Phase

---

## Table of Contents
1. [System Overview](#system-overview)
2. [Architecture Diagrams](#architecture-diagrams)
3. [Current Implementation Status](#current-implementation-status)
4. [Features to Be Added](#features-to-be-added)
5. [Testing Requirements](#testing-requirements)
6. [Setup Instructions](#setup-instructions)
7. [Use Cases](#use-cases)
8. [API Documentation](#api-documentation)

---

## System Overview

### What This System Does

The **AI Gmail Inbox Manager** is an intelligent email management system that automatically:
- **Monitors** your Gmail inbox every 5 minutes
- **Analyzes** emails using OpenAI GPT-4 for content, sentiment, and priority
- **Extracts** actionable items (tasks, bills, calendar events)
- **Categorizes** emails (work, personal, bills, promotional, etc.)
- **Stores** processed data in a MySQL database
- **Displays** insights on an Angular dashboard
- **Notifies** you in real-time about important emails (planned)
- **Sends** WhatsApp notifications for critical emails (planned)

### Technology Stack

**Backend**:
- Spring Boot 4.0.0
- MySQL 8.0+ with HikariCP connection pooling
- Spring Security with OAuth2 (Google)
- JWT authentication
- RESTful APIs
- WebSocket (for real-time notifications - to be added)

**Frontend**:
- Angular 20.3.0 with Server-Side Rendering (SSR)
- OAuth2 Google authentication
- Responsive dashboard
- Real-time updates (to be added)

**Automation**:
- n8n workflow engine (v5.x)
- OpenAI GPT-4 API integration
- Gmail API integration

**Notifications (Planned)**:
- WebSocket server for real-time notifications
- Twilio API for WhatsApp messaging

---

## Architecture Diagrams

### System Architecture

```mermaid
graph TB
    subgraph "User Interface"
        A[Angular Frontend<br/>Port 4200]
        A1[Dashboard]
        A2[Email Viewer]
        A3[Task Manager]
        A4[Bill Tracker]
        A5[Calendar View]
        A --> A1
        A --> A2
        A --> A3
        A --> A4
        A --> A5
    end

    subgraph "Backend Services"
        B[Spring Boot Backend<br/>Port 8080]
        B1[REST Controllers]
        B2[WebSocket Server<br/>Real-time Notifications]
        B3[OAuth2 Service]
        B4[JWT Service]
        B5[Email Processing Service]
        B6[WhatsApp Service<br/>Twilio Integration]
        B --> B1
        B --> B2
        B --> B3
        B --> B4
        B --> B5
        B --> B6
    end

    subgraph "Automation Layer"
        C[n8n Workflow<br/>Port 5678]
        C1[Schedule Trigger<br/>Every 5 min]
        C2[Gmail Node]
        C3[OpenAI Analysis]
        C4[Data Processing]
        C5[Webhook POST]
        C1 --> C2
        C2 --> C3
        C3 --> C4
        C4 --> C5
    end

    subgraph "External Services"
        D[Google OAuth2]
        E[Gmail API]
        F[OpenAI API<br/>GPT-4]
        G[Twilio API<br/>WhatsApp]
    end

    subgraph "Data Storage"
        H[(MySQL Database<br/>gmail_inbox_manager)]
        H1[Users]
        H2[Emails]
        H3[Tasks]
        H4[Bills]
        H5[Calendar Events]
        H6[Notifications]
        H --> H1
        H --> H2
        H --> H3
        H --> H4
        H --> H5
        H --> H6
    end

    A -.OAuth Login.-> D
    A <-->|REST API + WebSocket| B
    B <--> H
    B -.OAuth Token.-> D
    C --> E
    C --> F
    C -->|POST /webhooks| B
    B --> G
    B2 -.Real-time Updates.-> A

    style B2 fill:#ffeb3b,stroke:#f57c00
    style B6 fill:#ffeb3b,stroke:#f57c00
    style H6 fill:#ffeb3b,stroke:#f57c00
```

### n8n Workflow Detail

```mermaid
graph LR
    A[Schedule Trigger<br/>Every 5 minutes] --> B[Gmail Node<br/>Fetch 100 Unread<br/>Simplify OFF]
    B --> C[Extract Email Data<br/>9 Fields]
    C --> D[OpenAI Chat Model<br/>GPT-4 Analysis]
    D --> E[Code Node<br/>Parse & Combine Data]
    E --> F[HTTP Request<br/>POST to Backend]
    F --> G{Status Check}
    G -->|200 OK| H[Success Log]
    G -->|Error| I[Error Notification]

    style A fill:#4caf50
    style D fill:#2196f3
    style F fill:#ff9800
    style G fill:#9c27b0
```

### Class Diagram

```mermaid
classDiagram
    class User {
        +Long id
        +String email
        +String name
        +String profilePictureUrl
        +String provider
        +String providerId
        +LocalDateTime createdAt
        +LocalDateTime updatedAt
        +UserSettings settings
        +List~Email~ emails
        +List~Task~ tasks
        +List~Bill~ bills
        +List~CalendarEvent~ calendarEvents
        +List~Notification~ notifications
    }

    class UserSettings {
        +Long id
        +User user
        +Boolean emailNotifications
        +Boolean whatsappNotifications
        +Boolean highPriorityOnly
        +String whatsappNumber
        +String timezone
        +String language
        +LocalDateTime updatedAt
    }

    class Email {
        +Long id
        +User user
        +String gmailMessageId
        +String threadId
        +String subject
        +String sender
        +String senderName
        +String body
        +LocalDateTime receivedAt
        +Boolean hasAttachments
        +Integer attachmentCount
        +String category
        +String sentiment
        +String priority
        +String summary
        +Boolean requiresReply
        +Boolean isNewsletter
        +Boolean containsLinks
        +Boolean isRead
        +LocalDateTime processedAt
        +List~Task~ extractedTasks
        +List~Bill~ extractedBills
        +List~CalendarEvent~ extractedEvents
    }

    class Task {
        +Long id
        +User user
        +Email email
        +String title
        +String description
        +LocalDate dueDate
        +String priority
        +Boolean completed
        +LocalDateTime createdAt
        +LocalDateTime completedAt
    }

    class Bill {
        +Long id
        +User user
        +Email email
        +String vendor
        +BigDecimal amount
        +String currency
        +LocalDate dueDate
        +Boolean paid
        +LocalDateTime paidAt
        +String billNumber
        +LocalDateTime createdAt
    }

    class CalendarEvent {
        +Long id
        +User user
        +Email email
        +String title
        +String description
        +LocalDateTime startDate
        +LocalDateTime endDate
        +String location
        +Boolean allDay
        +String eventType
        +LocalDateTime createdAt
    }

    class Notification {
        +Long id
        +User user
        +Email email
        +String type
        +String title
        +String message
        +Boolean read
        +Boolean sentViaWhatsApp
        +LocalDateTime createdAt
        +LocalDateTime readAt
    }

    class WebhookEvent {
        +Long id
        +String source
        +String eventType
        +String payload
        +Boolean processed
        +String processingStatus
        +String errorMessage
        +LocalDateTime receivedAt
        +LocalDateTime processedAt
    }

    class DraftReply {
        +Long id
        +Email email
        +String draftContent
        +Boolean approved
        +Boolean sent
        +LocalDateTime createdAt
        +LocalDateTime sentAt
    }

    User "1" --> "1" UserSettings : has
    User "1" --> "*" Email : receives
    User "1" --> "*" Task : has
    User "1" --> "*" Bill : owes
    User "1" --> "*" CalendarEvent : schedules
    User "1" --> "*" Notification : receives
    Email "1" --> "*" Task : extracts
    Email "1" --> "*" Bill : contains
    Email "1" --> "*" CalendarEvent : mentions
    Email "1" --> "*" Notification : triggers
    Email "1" --> "0..1" DraftReply : generates
```

### Use Case Diagram

```mermaid
graph TB
    subgraph "AI Gmail Inbox Manager System"
        UC1[Monitor Gmail Inbox]
        UC2[Analyze Email Content]
        UC3[Extract Tasks]
        UC4[Extract Bills]
        UC5[Extract Calendar Events]
        UC6[Categorize Emails]
        UC7[Assign Priority]
        UC8[View Dashboard]
        UC9[Manage Tasks]
        UC10[Track Bills]
        UC11[View Calendar]
        UC12[Receive Real-time Notifications]
        UC13[Receive WhatsApp Alerts]
        UC14[Configure Settings]
        UC15[OAuth Login]
    end

    User((User))
    n8n((n8n<br/>Automation))
    OpenAI((OpenAI<br/>GPT-4))
    Gmail((Gmail<br/>API))
    Twilio((Twilio<br/>WhatsApp))

    User --> UC8
    User --> UC9
    User --> UC10
    User --> UC11
    User --> UC12
    User --> UC13
    User --> UC14
    User --> UC15

    n8n --> UC1
    n8n --> Gmail
    UC1 --> UC2
    UC2 --> OpenAI
    UC2 --> UC3
    UC2 --> UC4
    UC2 --> UC5
    UC2 --> UC6
    UC2 --> UC7
    UC7 --> UC12
    UC12 --> UC13
    UC13 --> Twilio

    style UC12 fill:#ffeb3b
    style UC13 fill:#ffeb3b
```

### Sequence Diagram - Email Processing Flow

```mermaid
sequenceDiagram
    participant Schedule as n8n Schedule
    participant Gmail as Gmail API
    participant OpenAI as OpenAI GPT-4
    participant n8n as n8n Workflow
    participant Backend as Spring Boot
    participant DB as MySQL
    participant WS as WebSocket
    participant User as Angular App
    participant WhatsApp as Twilio API

    Schedule->>Gmail: Fetch unread emails (every 5 min)
    Gmail-->>n8n: Return email data
    n8n->>n8n: Extract 9 fields
    n8n->>OpenAI: Analyze email content
    OpenAI-->>n8n: Return AI analysis (JSON)
    n8n->>n8n: Combine email + AI data
    n8n->>Backend: POST /api/webhooks/n8n/email-processed
    Backend->>DB: Save Email, Tasks, Bills, Events
    
    alt High Priority Email
        Backend->>DB: Create Notification record
        Backend->>WS: Broadcast notification
        WS-->>User: Real-time notification
        
        alt WhatsApp Enabled
            Backend->>WhatsApp: Send WhatsApp message
            WhatsApp-->>User: WhatsApp notification
        end
    end
    
    Backend-->>n8n: Return 200 OK
    User->>Backend: GET /api/emails
    Backend->>DB: Query emails
    DB-->>Backend: Return data
    Backend-->>User: Display on dashboard
```

---

## Current Implementation Status

### ✅ COMPLETED (100%)

#### Backend - Spring Boot Application
- [x] **Project Structure**
  - Complete Maven project with pom.xml
  - Package structure: `com.gmailapp`
  - All configuration files in place

- [x] **Database Configuration**
  - MySQL connection with HikariCP
  - Optimized connection pool settings
  - Auto-create database enabled
  - JPA/Hibernate with entity scanning

- [x] **Security Implementation**
  - OAuth2 Google authentication
  - JWT token generation and validation
  - SecurityConfig with protected routes
  - Custom OAuth2 success/failure handlers
  - User details service implementation

- [x] **Entity Models (8 entities)**
  - `User` - User accounts with OAuth2 data
  - `UserSettings` - User preferences
  - `Email` - Processed email records
  - `Task` - Extracted tasks
  - `Bill` - Extracted bills
  - `CalendarEvent` - Extracted events
  - `DraftReply` - AI-generated replies
  - `WebhookEvent` - Webhook processing logs
  - `Subscription` - Newsletter management
  - `FollowUp` - Follow-up tracking

- [x] **Repository Layer**
  - All JPA repositories for CRUD operations
  - Custom query methods
  - Pagination and sorting support

- [x] **Service Layer**
  - `EmailService` - Email CRUD operations
  - `TaskService` - Task management
  - `BillService` - Bill tracking
  - `CalendarEventService` - Event management
  - `UserService` - User profile management
  - `WebhookProcessingService` - n8n webhook handler
  - `NotificationService` - Notification management

- [x] **Controller Layer (REST APIs)**
  - `AuthController` - Login, register, OAuth callbacks
  - `EmailController` - Email CRUD, filtering, search
  - `TaskController` - Task management endpoints
  - `BillController` - Bill tracking endpoints
  - `CalendarEventController` - Event endpoints
  - `UserController` - User profile endpoints
  - `WebhookController` - n8n webhook endpoint
  - `TestController` - Health check endpoints

- [x] **Configuration Classes**
  - `SecurityConfig` - Spring Security setup
  - `CorsConfig` - Cross-origin configuration
  - `OpenApiConfig` - Swagger documentation
  - `CacheConfig` - Caching configuration
  - `AsyncConfig` - Async task execution
  - `N8nWebhookConfig` - Webhook validation

- [x] **Exception Handling**
  - Custom exceptions (ResourceNotFound, Unauthorized, etc.)
  - Global exception handler
  - Validation error responses

- [x] **Application Properties**
  - `application.yml` - Main configuration
  - `application-dev.yml` - Development profile
  - `application-prod.yml` - Production profile
  - Environment variable support

#### Frontend - Angular Application
- [x] **Project Setup**
  - Angular 20.3.0 with SSR
  - TypeScript configuration
  - Routing configuration

- [x] **Authentication**
  - OAuth2 login flow
  - JWT token storage
  - Auth guard for protected routes
  - Automatic token refresh

- [x] **Components**
  - Dashboard component
  - Email list component
  - Task list component
  - Bill tracker component
  - Calendar view component
  - User profile component

- [x] **Services**
  - AuthService - Authentication logic
  - EmailService - Email API calls
  - TaskService - Task API calls
  - BillService - Bill API calls
  - CalendarService - Event API calls

- [x] **Styling**
  - Responsive design
  - Modern UI components

#### n8n Workflow (Partially Complete)
- [x] **Workflow Created**: "Gmail AI Inbox Manager"
- [x] **Node 1: Schedule Trigger**
  - Interval: Every 5 minutes
  - Status: ✅ Working

- [x] **Node 2: Gmail**
  - Operation: Get Many
  - Limit: 100 emails
  - Filter: Unread messages
  - Simplify: OFF (to get full data)
  - OAuth2 credentials configured
  - Status: ✅ Working

- [x] **Node 3: Extract Email Data**
  - Fields: 9 fields extracted
  - `gmailMessageId`: `{{ $json.id }}`
  - `threadId`: `{{ $json.threadId }}`
  - `subject`: `{{ $json.subject }}`
  - `sender`: `{{ $json.from.value[0].address }}`
  - `senderName`: `{{ $json.from.value[0].name }}`
  - `receivedAt`: `{{ $json.date }}`
  - `body`: `{{ $json.text.substring(0, 500) }}`
  - `hasAttachments`: `{{ $json.sizeEstimate > 50000 }}` (size-based heuristic)
  - `attachmentCount`: `{{ $json.sizeEstimate > 50000 ? 1 : 0 }}`
  - Status: ✅ Working (7/9 fields perfect, attachments approximate)

### ⚠️ IN PROGRESS (0%)

#### n8n Workflow - Remaining Nodes
- [ ] **Node 4: OpenAI Chat Model** - NOT CREATED
- [ ] **Node 5: Code (JavaScript)** - NOT CREATED
- [ ] **Node 6: HTTP Request** - NOT CREATED
- [ ] **Node 7: IF (Error Handling)** - NOT CREATED

---

## Features to Be Added

### 🚀 HIGH PRIORITY - Core Workflow Completion

#### 1. Complete n8n Workflow

**Node 4: OpenAI Chat Model**
```yaml
Configuration:
  Model: gpt-4
  Temperature: 0.3
  Max Tokens: 1000
  
System Message: |
  You are an AI email assistant that analyzes emails and extracts actionable information. 
  Analyze the email and respond ONLY with valid JSON in this exact format:
  {
    "category": "promotional|important|personal|work|bills|social|other",
    "sentiment": "positive|neutral|negative",
    "priority": "high|medium|low",
    "summary": "brief 1-2 sentence summary",
    "extractedTasks": [
      {"title": "task description", "dueDate": "YYYY-MM-DD or null", "priority": "high|medium|low"}
    ],
    "extractedBills": [
      {"vendor": "company name", "amount": 99.99, "dueDate": "YYYY-MM-DD", "currency": "USD"}
    ],
    "extractedCalendarEvents": [
      {"title": "event name", "startDate": "YYYY-MM-DD", "endDate": "YYYY-MM-DD or null", "location": "place or null"}
    ],
    "requiresReply": true|false,
    "isNewsletter": true|false,
    "containsLinks": true|false
  }

User Message: |
  {{ "Analyze this email:\n\nFrom: " + $json.sender + " (" + $json.senderName + ")\nSubject: " + $json.subject + "\nReceived: " + $json.receivedAt + "\n\nBody:\n" + $json.body }}
```

**Implementation Steps**:
1. Get OpenAI API key from https://platform.openai.com/api-keys
2. In n8n, click + after "Extract Email Data" node
3. Search for "OpenAI Chat Model"
4. Add credential with API key
5. Configure messages as shown above
6. Test with sample email

**Node 5: Code Node (JavaScript)**
```javascript
// Get email data from previous node
const emailData = $('Extract Email Data').all()[0].json;

// Get AI analysis from OpenAI node
const aiResponse = $input.all()[0].json;

// Parse the AI response
let aiAnalysis;
try {
  const content = aiResponse.message?.content || aiResponse.choices?.[0]?.message?.content || '{}';
  aiAnalysis = JSON.parse(content);
} catch (error) {
  aiAnalysis = {
    category: "other",
    sentiment: "neutral",
    priority: "medium",
    summary: "Unable to analyze",
    extractedTasks: [],
    extractedBills: [],
    extractedCalendarEvents: [],
    requiresReply: false,
    isNewsletter: false,
    containsLinks: false
  };
}

// Combine email data with AI analysis
const payload = {
  gmailMessageId: emailData.gmailMessageId,
  threadId: emailData.threadId,
  subject: emailData.subject,
  sender: emailData.sender,
  senderName: emailData.senderName,
  receivedAt: emailData.receivedAt,
  body: emailData.body,
  hasAttachments: emailData.hasAttachments,
  attachmentCount: emailData.attachmentCount,
  category: aiAnalysis.category,
  sentiment: aiAnalysis.sentiment,
  priority: aiAnalysis.priority,
  summary: aiAnalysis.summary,
  requiresReply: aiAnalysis.requiresReply,
  isNewsletter: aiAnalysis.isNewsletter,
  containsLinks: aiAnalysis.containsLinks,
  extractedTasks: aiAnalysis.extractedTasks || [],
  extractedBills: aiAnalysis.extractedBills || [],
  extractedCalendarEvents: aiAnalysis.extractedCalendarEvents || [],
  processedAt: new Date().toISOString(),
  source: "n8n-gmail-workflow"
};

return [{ json: payload }];
```

**Implementation Steps**:
1. Click + after OpenAI node
2. Search for "Code"
3. Select JavaScript mode
4. Paste code above
5. Test execution

**Node 6: HTTP Request**
```yaml
Method: POST
URL: http://localhost:8080/api/webhooks/n8n/email-processed
Authentication: None
Headers:
  - Content-Type: application/json
  - X-Webhook-Source: n8n
  - X-Webhook-Secret: change-this-in-production
Body Content Type: JSON
Timeout: 30000
```

**Implementation Steps**:
1. Ensure backend is running on port 8080
2. Click + after Code node
3. Search for "HTTP Request"
4. Configure as shown above
5. Test POST request

**Node 7: IF Node (Error Handling)**
```yaml
Condition:
  Value 1: {{ $json.statusCode }}
  Operation: Equal
  Value 2: 200

True Branch: Success Log
False Branch: Error Notification
```

**Implementation Steps**:
1. Click + after HTTP Request
2. Search for "IF"
3. Configure condition
4. Add "No Operation" or "Set" node to True branch
5. Add error notification to False branch

---

### 🔔 HIGH PRIORITY - Real-time Notification System

#### Backend Implementation

**1. Add WebSocket Dependencies to `pom.xml`**
```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-websocket</artifactId>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-messaging</artifactId>
</dependency>
```

**2. Create WebSocket Configuration**
```java
// File: Backend/src/main/java/com/gmailapp/config/WebSocketConfig.java
@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {
    
    @Override
    public void configureMessageBroker(MessageBrokerRegistry config) {
        config.enableSimpleBroker("/topic");
        config.setApplicationDestinationPrefixes("/app");
    }
    
    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        registry.addEndpoint("/ws")
                .setAllowedOrigins("http://localhost:4200")
                .withSockJS();
    }
}
```

**3. Create Notification Service**
```java
// File: Backend/src/main/java/com/gmailapp/services/RealTimeNotificationService.java
@Service
public class RealTimeNotificationService {
    
    @Autowired
    private SimpMessagingTemplate messagingTemplate;
    
    @Autowired
    private NotificationRepository notificationRepository;
    
    public void sendNotification(User user, Email email) {
        // Create notification record
        Notification notification = new Notification();
        notification.setUser(user);
        notification.setEmail(email);
        notification.setType(email.getPriority());
        notification.setTitle("New " + email.getPriority() + " priority email");
        notification.setMessage(email.getSummary());
        notification.setRead(false);
        notification.setCreatedAt(LocalDateTime.now());
        
        notificationRepository.save(notification);
        
        // Send via WebSocket
        messagingTemplate.convertAndSendToUser(
            user.getEmail(),
            "/queue/notifications",
            notification
        );
    }
}
```

**4. Update WebhookProcessingService**
```java
// Add to: Backend/src/main/java/com/gmailapp/services/impl/WebhookProcessingServiceImpl.java

@Autowired
private RealTimeNotificationService notificationService;

// In processEmailData method, after saving email:
if ("high".equalsIgnoreCase(email.getPriority()) || 
    "important".equalsIgnoreCase(email.getCategory())) {
    notificationService.sendNotification(user, email);
}
```

**5. Create Notification Controller**
```java
// File: Backend/src/main/java/com/gmailapp/controller/NotificationController.java
@RestController
@RequestMapping("/api/notifications")
public class NotificationController {
    
    @Autowired
    private NotificationService notificationService;
    
    @GetMapping
    public ResponseEntity<List<Notification>> getUserNotifications(
        @AuthenticationPrincipal UserDetails userDetails) {
        // Return user's notifications
    }
    
    @PutMapping("/{id}/read")
    public ResponseEntity<Void> markAsRead(@PathVariable Long id) {
        // Mark notification as read
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteNotification(@PathVariable Long id) {
        // Delete notification
    }
}
```

#### Frontend Implementation

**1. Install WebSocket Dependencies**
```bash
cd Frontend/frontend
npm install sockjs-client @stomp/stompjs rxjs
```

**2. Create WebSocket Service**
```typescript
// File: Frontend/frontend/src/app/services/websocket.service.ts
import { Injectable } from '@angular/core';
import { Client, Message } from '@stomp/stompjs';
import * as SockJS from 'sockjs-client';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {
  private client: Client;
  private notifications$ = new BehaviorSubject<any>(null);

  connect(token: string): void {
    this.client = new Client({
      webSocketFactory: () => new SockJS('http://localhost:8080/ws'),
      connectHeaders: {
        Authorization: `Bearer ${token}`
      },
      onConnect: () => {
        this.client.subscribe('/user/queue/notifications', (message: Message) => {
          const notification = JSON.parse(message.body);
          this.notifications$.next(notification);
          this.showBrowserNotification(notification);
        });
      }
    });
    this.client.activate();
  }

  getNotifications(): Observable<any> {
    return this.notifications$.asObservable();
  }

  private showBrowserNotification(notification: any): void {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(notification.title, {
        body: notification.message,
        icon: '/assets/logo.png'
      });
    }
  }

  disconnect(): void {
    if (this.client) {
      this.client.deactivate();
    }
  }
}
```

**3. Update App Component**
```typescript
// File: Frontend/frontend/src/app/app.ts
import { WebSocketService } from './services/websocket.service';

export class AppComponent implements OnInit {
  constructor(
    private authService: AuthService,
    private wsService: WebSocketService
  ) {}

  ngOnInit(): void {
    if (this.authService.isAuthenticated()) {
      const token = this.authService.getToken();
      this.wsService.connect(token);
      
      // Request browser notification permission
      if ('Notification' in window) {
        Notification.requestPermission();
      }
    }

    this.wsService.getNotifications().subscribe(notification => {
      if (notification) {
        // Show in-app notification toast
        this.showToast(notification);
      }
    });
  }
}
```

---

### 📱 HIGH PRIORITY - WhatsApp Notification System

#### Backend Implementation

**1. Add Twilio Dependency to `pom.xml`**
```xml
<dependency>
    <groupId>com.twilio.sdk</groupId>
    <artifactId>twilio</artifactId>
    <version>9.14.1</version>
</dependency>
```

**2. Add Configuration to `application.yml`**
```yaml
twilio:
  account-sid: ${TWILIO_ACCOUNT_SID}
  auth-token: ${TWILIO_AUTH_TOKEN}
  whatsapp-from: ${TWILIO_WHATSAPP_FROM:whatsapp:+14155238886}
```

**3. Create Twilio Configuration**
```java
// File: Backend/src/main/java/com/gmailapp/config/TwilioConfig.java
@Configuration
public class TwilioConfig {
    
    @Value("${twilio.account-sid}")
    private String accountSid;
    
    @Value("${twilio.auth-token}")
    private String authToken;
    
    @PostConstruct
    public void initTwilio() {
        Twilio.init(accountSid, authToken);
    }
}
```

**4. Create WhatsApp Service**
```java
// File: Backend/src/main/java/com/gmailapp/services/WhatsAppService.java
@Service
@Slf4j
public class WhatsAppService {
    
    @Value("${twilio.whatsapp-from}")
    private String fromNumber;
    
    @Autowired
    private NotificationRepository notificationRepository;
    
    public void sendEmailNotification(User user, Email email) {
        // Check if user has WhatsApp enabled
        if (!user.getSettings().getWhatsappNotifications()) {
            return;
        }
        
        // Check if user wants high priority only
        if (user.getSettings().getHighPriorityOnly() && 
            !"high".equalsIgnoreCase(email.getPriority())) {
            return;
        }
        
        String whatsappNumber = user.getSettings().getWhatsappNumber();
        if (whatsappNumber == null || whatsappNumber.isEmpty()) {
            log.warn("User {} has WhatsApp enabled but no number configured", user.getEmail());
            return;
        }
        
        // Format message
        String message = String.format(
            "📧 *New Email Alert*\n\n" +
            "From: %s\n" +
            "Subject: %s\n" +
            "Priority: %s\n\n" +
            "Summary: %s\n\n" +
            "Open app to view full details.",
            email.getSenderName(),
            email.getSubject(),
            email.getPriority().toUpperCase(),
            email.getSummary()
        );
        
        try {
            Message whatsappMessage = Message.creator(
                new PhoneNumber("whatsapp:" + whatsappNumber),
                new PhoneNumber(fromNumber),
                message
            ).create();
            
            log.info("WhatsApp message sent: {}", whatsappMessage.getSid());
            
            // Update notification record
            Notification notification = notificationRepository
                .findByEmailAndUser(email, user)
                .orElse(null);
            if (notification != null) {
                notification.setSentViaWhatsApp(true);
                notificationRepository.save(notification);
            }
            
        } catch (Exception e) {
            log.error("Failed to send WhatsApp message", e);
        }
    }
}
```

**5. Update WebhookProcessingService**
```java
// Add to: Backend/src/main/java/com/gmailapp/services/impl/WebhookProcessingServiceImpl.java

@Autowired
private WhatsAppService whatsAppService;

// In processEmailData method, after saving email:
if (("high".equalsIgnoreCase(email.getPriority()) || 
     "important".equalsIgnoreCase(email.getCategory())) &&
    user.getSettings().getWhatsappNotifications()) {
    whatsAppService.sendEmailNotification(user, email);
}
```

**6. Update UserSettings Entity**
```java
// Add to: Backend/src/main/java/com/gmailapp/entities/UserSettings.java

@Column(name = "whatsapp_notifications")
private Boolean whatsappNotifications = false;

@Column(name = "whatsapp_number")
private String whatsappNumber;

@Column(name = "high_priority_only")
private Boolean highPriorityOnly = true;
```

**7. Update Notification Entity**
```java
// Add to: Backend/src/main/java/com/gmailapp/entities/Notification.java

@Column(name = "sent_via_whatsapp")
private Boolean sentViaWhatsApp = false;
```

#### Frontend Implementation

**1. Add WhatsApp Settings to User Settings Page**
```typescript
// File: Frontend/frontend/src/app/components/user-settings/user-settings.component.html
<div class="settings-section">
  <h3>WhatsApp Notifications</h3>
  
  <label>
    <input type="checkbox" [(ngModel)]="settings.whatsappNotifications">
    Enable WhatsApp notifications
  </label>
  
  <div *ngIf="settings.whatsappNotifications">
    <label>
      WhatsApp Number:
      <input type="tel" 
             [(ngModel)]="settings.whatsappNumber" 
             placeholder="+1234567890"
             pattern="^\+[1-9]\d{1,14}$">
    </label>
    <small>Format: +[country code][number] (e.g., +12025551234)</small>
    
    <label>
      <input type="checkbox" [(ngModel)]="settings.highPriorityOnly">
      Only notify for high-priority emails
    </label>
  </div>
</div>

<button (click)="saveSettings()">Save Settings</button>
```

#### Twilio Setup Steps

1. **Create Twilio Account**:
   - Go to https://www.twilio.com/try-twilio
   - Sign up for free trial
   - Get $15 credit (enough for testing)

2. **Enable WhatsApp**:
   - Go to Twilio Console → Messaging → Try it out → Send a WhatsApp message
   - You'll get a Twilio Sandbox number (e.g., +1 415 523 8886)
   - Users must send "join [sandbox-keyword]" to this number first

3. **Get Credentials**:
   - Account SID: Found in Twilio Console dashboard
   - Auth Token: Found in Twilio Console dashboard
   - WhatsApp From Number: whatsapp:+14155238886 (or your number)

4. **Add to `.env`**:
   ```
   TWILIO_ACCOUNT_SID=AC...
   TWILIO_AUTH_TOKEN=your_auth_token
   TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
   ```

5. **Production Setup** (for real deployment):
   - Request production WhatsApp access from Twilio
   - Get your own WhatsApp Business number
   - No sandbox keyword needed in production

---

### 📋 MEDIUM PRIORITY - Additional Features

#### 1. Email Reply Suggestions
- AI-generated draft replies for emails
- User can edit and send via Gmail API
- Store draft history

#### 2. Smart Filtering
- Filter by category, priority, date range
- Save filter presets
- Search functionality

#### 3. Email Analytics
- Dashboard charts (emails by category, sentiment analysis)
- Weekly/monthly reports
- Productivity insights

#### 4. Attachment Management
- Download attachments via API
- Preview images and PDFs
- Store in backend file system

#### 5. Subscription Management
- Detect newsletter patterns
- One-click unsubscribe
- Group by sender

---

## Testing Requirements

### Unit Tests (To Be Created)

#### Backend Tests
```bash
Location: Backend/src/test/java/com/gmailapp/
```

**1. Service Layer Tests**:
- [ ] `EmailServiceTest.java` - Test CRUD operations
- [ ] `TaskServiceTest.java` - Test task management
- [ ] `BillServiceTest.java` - Test bill tracking
- [ ] `WebhookProcessingServiceTest.java` - Test webhook processing
- [ ] `WhatsAppServiceTest.java` - Test WhatsApp integration
- [ ] `RealTimeNotificationServiceTest.java` - Test WebSocket notifications

**2. Controller Tests**:
- [ ] `EmailControllerTest.java` - Test REST endpoints
- [ ] `WebhookControllerTest.java` - Test webhook endpoint
- [ ] `AuthControllerTest.java` - Test OAuth flow

**3. Integration Tests**:
- [ ] Test complete email processing flow
- [ ] Test database transactions
- [ ] Test OAuth authentication

**Example Test**:
```java
@SpringBootTest
@AutoConfigureMockMvc
class WebhookProcessingServiceTest {
    
    @Autowired
    private WebhookProcessingService service;
    
    @MockBean
    private EmailRepository emailRepository;
    
    @Test
    void testProcessEmailData_Success() {
        // Arrange
        N8nWebhookRequest request = createMockRequest();
        User user = createMockUser();
        
        // Act
        WebhookProcessingResponse response = service.processEmailData(request, user);
        
        // Assert
        assertEquals("SUCCESS", response.getStatus());
        verify(emailRepository, times(1)).save(any(Email.class));
    }
}
```

#### Frontend Tests
```bash
Location: Frontend/frontend/src/app/
```

**1. Component Tests**:
- [ ] `dashboard.component.spec.ts` - Test dashboard rendering
- [ ] `email-list.component.spec.ts` - Test email display
- [ ] `task-list.component.spec.ts` - Test task management

**2. Service Tests**:
- [ ] `auth.service.spec.ts` - Test authentication logic
- [ ] `websocket.service.spec.ts` - Test WebSocket connection

**Example Test**:
```typescript
describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should login successfully', () => {
    const mockResponse = { token: 'test-token' };
    service.login('test@example.com', 'password').subscribe(response => {
      expect(response.token).toBe('test-token');
    });
    const req = httpMock.expectOne('http://localhost:8080/api/auth/login');
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });
});
```

### Integration Testing

#### 1. n8n Workflow Testing
- [ ] **Manual Test**: Click "Execute Workflow" in n8n
- [ ] Verify Gmail node fetches emails
- [ ] Verify OpenAI analyzes correctly
- [ ] Verify data posted to backend
- [ ] Check MySQL database for saved records

#### 2. End-to-End Testing
- [ ] OAuth login flow (Google)
- [ ] Email processing (n8n → Backend → Database)
- [ ] Dashboard display (Frontend → Backend → Database)
- [ ] Real-time notification (WebSocket)
- [ ] WhatsApp notification (Twilio)
- [ ] Task creation and completion
- [ ] Bill payment tracking
- [ ] Calendar event viewing

#### 3. Performance Testing
- [ ] Test with 100 emails
- [ ] Test with 1000 emails
- [ ] Measure API response times
- [ ] Check database query performance
- [ ] Monitor memory usage

### Security Testing
- [ ] SQL injection prevention
- [ ] XSS prevention
- [ ] CSRF protection
- [ ] JWT token expiration
- [ ] OAuth token security
- [ ] Environment variable security (no hardcoded secrets)

---

## Setup Instructions

### Prerequisites
- Java 17+
- Node.js 18+
- MySQL 8.0+
- n8n (npm install -g n8n)
- OpenAI API key
- Google Cloud OAuth2 credentials
- Twilio account (for WhatsApp)

### Backend Setup

1. **Clone Repository**:
```bash
git clone https://github.com/kusoyaji/GmailApp.git
cd GmailApp/Backend
```

2. **Create MySQL Database**:
```sql
CREATE DATABASE gmail_inbox_manager;
```

3. **Configure Environment Variables**:
Create `.env` file in Backend directory:
```bash
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
DB_URL=jdbc:mysql://localhost:3306/gmail_inbox_manager
DB_USERNAME=root
DB_PASSWORD=root
JWT_SECRET=your-jwt-secret-key-here
JWT_EXPIRATION=86400000
N8N_WEBHOOK_SECRET=change-this-in-production
TWILIO_ACCOUNT_SID=your-twilio-sid
TWILIO_AUTH_TOKEN=your-twilio-token
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
```

4. **Install Dependencies & Run**:
```bash
./mvnw clean install
./mvnw spring-boot:run
```

Backend runs on: http://localhost:8080

### Frontend Setup

1. **Navigate to Frontend**:
```bash
cd ../Frontend/frontend
```

2. **Install Dependencies**:
```bash
npm install
```

3. **Run Development Server**:
```bash
npm start
```

Frontend runs on: http://localhost:4200

### n8n Setup

1. **Install n8n**:
```bash
npm install -g n8n
```

2. **Run n8n**:
```bash
n8n
```

n8n runs on: http://localhost:5678

3. **Create Workflow**:
- Go to http://localhost:5678
- Create new workflow: "Gmail AI Inbox Manager"
- Add nodes as described in the documentation
- Configure OAuth2 credentials for Gmail
- Add OpenAI API key
- Test and activate

### Database Verification

After starting backend, verify tables were created:
```sql
USE gmail_inbox_manager;
SHOW TABLES;

-- Should show:
-- users, user_settings, emails, tasks, bills, calendar_events,
-- notifications, webhook_events, draft_replies, subscriptions, follow_ups
```

---

## Use Cases

### Use Case 1: Automated Email Analysis
**Actor**: System (n8n workflow)  
**Goal**: Automatically analyze incoming emails every 5 minutes  
**Preconditions**: 
- n8n workflow is active
- Gmail API connected
- OpenAI API key configured

**Flow**:
1. Schedule trigger fires every 5 minutes
2. Gmail node fetches 100 unread emails
3. For each email:
   - Extract metadata (sender, subject, body)
   - Send to OpenAI for analysis
   - Parse AI response
   - POST structured data to backend
4. Backend saves email and extracted items
5. If high priority, trigger notifications

**Postconditions**: Email data stored in database, notifications sent if needed

---

### Use Case 2: User Views Dashboard
**Actor**: User  
**Goal**: View all processed emails with AI insights  
**Preconditions**: User is authenticated via Google OAuth

**Flow**:
1. User opens http://localhost:4200
2. Clicks "Login with Google"
3. Redirected to Google OAuth consent screen
4. After approval, redirected to dashboard
5. Dashboard displays:
   - Total emails count
   - Pending tasks
   - Unpaid bills
   - Upcoming events
   - Recent emails with categories and priorities
6. User can filter by priority, category, date range
7. User clicks on email to view full details

**Postconditions**: User sees organized email data

---

### Use Case 3: Real-time Notification
**Actor**: User  
**Goal**: Receive instant notification for important emails  
**Preconditions**: 
- User is logged in
- WebSocket connection established
- High-priority email arrives

**Flow**:
1. n8n processes new email
2. AI detects high priority
3. Backend saves email
4. Backend triggers RealTimeNotificationService
5. Notification sent via WebSocket
6. Frontend receives notification
7. Browser notification appears (if permission granted)
8. In-app toast message shows
9. Notification badge updated

**Postconditions**: User immediately aware of important email

---

### Use Case 4: WhatsApp Alert
**Actor**: User  
**Goal**: Receive WhatsApp message for critical emails  
**Preconditions**: 
- User enabled WhatsApp notifications in settings
- User added WhatsApp number
- User joined Twilio sandbox (sent "join [keyword]")

**Flow**:
1. High-priority email arrives
2. Backend processes email
3. Checks user settings: whatsappNotifications = true
4. Checks user settings: highPriorityOnly preference
5. WhatsAppService formats message
6. Twilio API sends WhatsApp message
7. User receives message on phone
8. Notification marked as sent in database

**Postconditions**: User notified on WhatsApp, can open app for details

---

### Use Case 5: Manage Extracted Tasks
**Actor**: User  
**Goal**: View and complete tasks extracted from emails  
**Preconditions**: User authenticated, tasks exist

**Flow**:
1. User navigates to Tasks page
2. System displays all tasks with:
   - Title
   - Due date
   - Priority
   - Source email link
3. User sorts by due date
4. User marks task as completed
5. Frontend sends PUT request to backend
6. Backend updates task status
7. UI updates with checkmark

**Postconditions**: Task marked complete, removed from pending list

---

### Use Case 6: Track Bill Payments
**Actor**: User  
**Goal**: View pending bills and mark as paid  
**Preconditions**: User authenticated, bills exist

**Flow**:
1. User navigates to Bills page
2. System displays bills with:
   - Vendor name
   - Amount
   - Due date
   - Payment status
3. Bills sorted by due date (earliest first)
4. Overdue bills highlighted in red
5. User clicks "Mark as Paid"
6. System updates bill status
7. Bill moves to "Paid" section

**Postconditions**: Bill marked paid with timestamp

---

### Use Case 7: Configure Notification Preferences
**Actor**: User  
**Goal**: Enable WhatsApp notifications for important emails  
**Preconditions**: User authenticated

**Flow**:
1. User navigates to Settings page
2. User enables "WhatsApp Notifications" toggle
3. User enters WhatsApp number: +1234567890
4. User selects "High priority only"
5. User clicks "Save Settings"
6. Frontend sends PUT request to backend
7. Backend validates phone number format
8. Backend saves settings
9. System confirms: "Settings saved successfully"

**Postconditions**: User will receive WhatsApp alerts for high-priority emails

---

## API Documentation

### Authentication Endpoints

**POST** `/api/auth/login`
```json
Request:
{
  "email": "user@example.com",
  "password": "password123"
}

Response:
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": 86400000,
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

**GET** `/oauth2/authorization/google`
- Redirects to Google OAuth consent screen

**GET** `/login/oauth2/code/google`
- OAuth callback, receives authorization code
- Returns JWT token

---

### Email Endpoints

**GET** `/api/emails`
```
Query Params:
- page: 0 (default)
- size: 20 (default)
- category: work|personal|bills|promotional|other
- priority: high|medium|low
- sentiment: positive|neutral|negative
- startDate: 2025-01-01
- endDate: 2025-12-31

Response:
{
  "content": [...emails],
  "totalElements": 100,
  "totalPages": 5,
  "number": 0
}
```

**GET** `/api/emails/{id}`
```json
Response:
{
  "id": 1,
  "gmailMessageId": "19adf46ef011a727",
  "subject": "Important Meeting Tomorrow",
  "sender": "boss@company.com",
  "senderName": "Boss Name",
  "body": "Email body...",
  "receivedAt": "2025-12-03T14:30:00",
  "category": "work",
  "priority": "high",
  "sentiment": "neutral",
  "summary": "Meeting scheduled for tomorrow at 2 PM",
  "hasAttachments": false,
  "extractedTasks": [...],
  "extractedBills": [],
  "extractedCalendarEvents": [...]
}
```

**PUT** `/api/emails/{id}/read`
- Marks email as read

**DELETE** `/api/emails/{id}`
- Deletes email (soft delete)

---

### Task Endpoints

**GET** `/api/tasks`
```
Query Params:
- completed: true|false
- priority: high|medium|low
- dueDateBefore: 2025-12-31
- dueDateAfter: 2025-01-01

Response: List of tasks
```

**POST** `/api/tasks`
```json
Request:
{
  "title": "Follow up on proposal",
  "description": "Send revised proposal to client",
  "dueDate": "2025-12-10",
  "priority": "high"
}

Response: Created task object
```

**PUT** `/api/tasks/{id}/complete`
- Marks task as completed

---

### Webhook Endpoint

**POST** `/api/webhooks/n8n/email-processed`
```json
Headers:
  X-Webhook-Source: n8n
  X-Webhook-Secret: change-this-in-production

Request:
{
  "gmailMessageId": "19adf46ef011a727",
  "threadId": "19adf46ef011a727",
  "subject": "Job Alert",
  "sender": "jobs@linkedin.com",
  "senderName": "LinkedIn Jobs",
  "receivedAt": "2025-12-03T14:30:00Z",
  "body": "Email body...",
  "hasAttachments": false,
  "attachmentCount": 0,
  "category": "work",
  "sentiment": "neutral",
  "priority": "medium",
  "summary": "Job opportunity for senior developer",
  "requiresReply": false,
  "isNewsletter": true,
  "containsLinks": true,
  "extractedTasks": [{...}],
  "extractedBills": [],
  "extractedCalendarEvents": [],
  "processedAt": "2025-12-03T14:35:00Z",
  "source": "n8n-gmail-workflow"
}

Response:
{
  "status": "SUCCESS",
  "message": "Email processed successfully",
  "emailId": 123,
  "tasksCreated": 1,
  "billsCreated": 0,
  "eventsCreated": 1
}
```

---

### Notification Endpoints

**GET** `/api/notifications`
```
Response: List of user's notifications
```

**PUT** `/api/notifications/{id}/read`
- Marks notification as read

**DELETE** `/api/notifications/{id}`
- Deletes notification

---

### WebSocket Endpoint

**WS** `/ws`
```
Connection: ws://localhost:8080/ws
Protocol: STOMP over SockJS

Subscribe to: /user/queue/notifications

Message Format:
{
  "id": 1,
  "type": "high",
  "title": "New high priority email",
  "message": "Meeting scheduled for tomorrow",
  "emailId": 123,
  "createdAt": "2025-12-03T14:35:00"
}
```

---

## Conclusion

This AI Gmail Inbox Manager is a comprehensive system that automates email analysis and management. The core functionality is complete, with the main workflow components ready for integration. The addition of real-time notifications and WhatsApp alerts will make it a powerful productivity tool.

### Quick Start Checklist

1. ✅ Backend running on port 8080
2. ✅ Frontend running on port 4200
3. ✅ MySQL database created
4. ✅ n8n installed and running on port 5678
5. ⚠️ Complete n8n workflow (add OpenAI, Code, HTTP Request nodes)
6. ⚠️ Add WebSocket support for real-time notifications
7. ⚠️ Add Twilio integration for WhatsApp notifications
8. ⚠️ Write unit and integration tests
9. ⚠️ Deploy to production

### Support & Resources

- **Repository**: https://github.com/kusoyaji/GmailApp
- **OpenAI API**: https://platform.openai.com/docs
- **Twilio API**: https://www.twilio.com/docs/whatsapp
- **n8n Documentation**: https://docs.n8n.io
- **Spring Boot**: https://spring.io/projects/spring-boot
- **Angular**: https://angular.io/docs

---

**Last Updated**: December 3, 2025  
**Version**: 1.0.0
