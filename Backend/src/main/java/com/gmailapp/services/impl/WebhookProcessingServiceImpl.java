package com.gmailapp.services.impl;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.gmailapp.dto.request.ExtractedBillDto;
import com.gmailapp.dto.request.ExtractedCalendarEventDto;
import com.gmailapp.dto.request.ExtractedTaskDto;
import com.gmailapp.dto.request.N8nWebhookRequest;
import com.gmailapp.dto.response.WebhookProcessingResponse;
import com.gmailapp.entities.*;
import com.gmailapp.exception.EmailProcessingException;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.gmailapp.repository.WebhookEventRepository;
import com.gmailapp.services.*;

import java.util.ArrayList;
import java.util.List;

@Service
public class WebhookProcessingServiceImpl implements WebhookProcessingService {

    private final EmailService emailService;
    private final TaskService taskService;
    private final BillService billService;
    private final CalendarEventService calendarEventService;
    private final DraftReplyService draftReplyService;
    private final UserService userService;
    private final WebhookEventRepository webhookEventRepository;
    private final ObjectMapper objectMapper;

    public WebhookProcessingServiceImpl(EmailService emailService,
                                       TaskService taskService,
                                       BillService billService,
                                       CalendarEventService calendarEventService,
                                       DraftReplyService draftReplyService,
                                       UserService userService,
                                       WebhookEventRepository webhookEventRepository,
                                       ObjectMapper objectMapper) {
        this.emailService = emailService;
        this.taskService = taskService;
        this.billService = billService;
        this.calendarEventService = calendarEventService;
        this.draftReplyService = draftReplyService;
        this.userService = userService;
        this.webhookEventRepository = webhookEventRepository;
        this.objectMapper = objectMapper;
    }

    @Override
    @Async
    @Transactional
    public WebhookProcessingResponse processWebhook(N8nWebhookRequest request, String sourceIp) {
        long startTime = System.currentTimeMillis();
        
        WebhookEvent webhookEvent = new WebhookEvent();
        webhookEvent.setEventType(request.getEventType());
        webhookEvent.setUserId(request.getUserId());
        webhookEvent.setSourceIp(sourceIp);
        webhookEvent.setStatus("PROCESSING");
        webhookEvent.setSignatureValid(true);

        try {
            webhookEvent.setPayload(objectMapper.writeValueAsString(request));
        } catch (Exception e) {
            webhookEvent.setPayload("Error serializing payload");
        }

        webhookEvent = webhookEventRepository.save(webhookEvent);

        try {
            // Verify user exists
            User user = userService.getUserById(request.getUserId());

            int tasksCreated = 0;
            int billsCreated = 0;
            int eventsCreated = 0;
            Email savedEmail = null;

            // Process email data
            if (request.getEmail() != null) {
                savedEmail = processEmailData(request.getEmail(), user);
                webhookEvent.setEmailId(savedEmail.getId());
            }

            // Process extracted tasks
            if (request.getExtractedTasks() != null && !request.getExtractedTasks().isEmpty()) {
                tasksCreated = processTasks(request.getExtractedTasks(), user, savedEmail);
            }

            // Process extracted bills
            if (request.getExtractedBills() != null && !request.getExtractedBills().isEmpty()) {
                billsCreated = processBills(request.getExtractedBills(), user, savedEmail);
            }

            // Process extracted calendar events
            if (request.getExtractedCalendarEvents() != null && !request.getExtractedCalendarEvents().isEmpty()) {
                eventsCreated = processCalendarEvents(request.getExtractedCalendarEvents(), user, savedEmail);
            }

            long processingTime = System.currentTimeMillis() - startTime;
            webhookEvent.markAsSuccess(processingTime);
            webhookEventRepository.save(webhookEvent);

            WebhookProcessingResponse response = new WebhookProcessingResponse();
            response.setSuccess(true);
            response.setMessage("Webhook processed successfully");
            response.setWebhookEventId(webhookEvent.getId());
            response.setTasksCreated(tasksCreated);
            response.setBillsCreated(billsCreated);
            response.setEventsCreated(eventsCreated);
            response.setProcessingTimeMs(processingTime);

            return response;

        } catch (Exception e) {
            webhookEvent.markAsFailed(e.getMessage());
            webhookEventRepository.save(webhookEvent);
            
            throw new EmailProcessingException("Failed to process webhook: " + e.getMessage(), e);
        }
    }

    private Email processEmailData(N8nWebhookRequest.EmailData emailData, User user) {
        Email email = new Email();
        email.setUser(user);
        email.setGmailMessageId(emailData.getGmailMessageId());
        email.setSubject(emailData.getSubject());
        email.setBody(emailData.getBody());
        email.setSender(emailData.getSender());
        email.setSenderName(emailData.getSenderName());
        email.setReceivedAt(emailData.getReceivedAt());
        email.setHasAttachments(emailData.getHasAttachments() != null ? emailData.getHasAttachments() : false);
        email.setAttachmentCount(emailData.getAttachmentCount() != null ? emailData.getAttachmentCount() : 0);
        
        // AI Analysis
        email.setImportance(emailData.getImportance());
        email.setUrgency(emailData.getUrgency());
        email.setSentiment(emailData.getSentiment());
        email.setTopic(emailData.getTopic());
        email.setAiSummary(emailData.getAiSummary());
        email.setSuggestedReply(emailData.getSuggestedReply());
        email.setPriority(emailData.getPriority());

        Email savedEmail = emailService.createEmail(email);

        // Create draft reply if suggested
        if (emailData.getSuggestedReply() != null && !emailData.getSuggestedReply().isEmpty()) {
            DraftReply draftReply = new DraftReply();
            draftReply.setEmail(savedEmail);
            draftReply.setContent(emailData.getSuggestedReply());
            draftReply.setTone("professional");
            draftReply.setConfidenceScore(8.0);
            draftReplyService.createDraftReply(draftReply);
        }

        return savedEmail;
    }

    private int processTasks(List<ExtractedTaskDto> taskDtos, User user, Email email) {
        int count = 0;
        for (ExtractedTaskDto dto : taskDtos) {
            Task task = new Task();
            task.setUser(user);
            task.setEmail(email);
            task.setTitle(dto.getTitle());
            task.setDescription(dto.getDescription());
            task.setDueDate(dto.getDueDate());
            task.setPriority(dto.getPriority() != null ? dto.getPriority() : "medium");
            task.setStatus("pending");
            task.setEstimatedTime(dto.getEstimatedTime());
            task.setTags(dto.getTags());
            
            taskService.createTask(task);
            count++;
        }
        return count;
    }

    private int processBills(List<ExtractedBillDto> billDtos, User user, Email email) {
        int count = 0;
        for (ExtractedBillDto dto : billDtos) {
            Bill bill = new Bill();
            bill.setUser(user);
            bill.setEmail(email);
            bill.setVendor(dto.getVendor());
            bill.setAmount(dto.getAmount());
            bill.setCurrency(dto.getCurrency() != null ? dto.getCurrency() : "USD");
            bill.setDueDate(dto.getDueDate());
            bill.setIssueDate(dto.getIssueDate());
            bill.setInvoiceNumber(dto.getInvoiceNumber());
            bill.setCategory(dto.getCategory());
            bill.setDescription(dto.getDescription());
            bill.setIsRecurring(dto.getIsRecurring() != null ? dto.getIsRecurring() : false);
            bill.setRecurringPeriod(dto.getRecurringPeriod());
            bill.setStatus("unpaid");
            
            billService.createBill(bill);
            count++;
        }
        return count;
    }

    private int processCalendarEvents(List<ExtractedCalendarEventDto> eventDtos, User user, Email email) {
        int count = 0;
        for (ExtractedCalendarEventDto dto : eventDtos) {
            CalendarEvent event = new CalendarEvent();
            event.setUser(user);
            event.setEmail(email);
            event.setTitle(dto.getTitle());
            event.setDescription(dto.getDescription());
            event.setStartTime(dto.getStartTime());
            event.setEndTime(dto.getEndTime());
            event.setLocation(dto.getLocation());
            event.setLocationType(dto.getLocationType());
            event.setAttendees(dto.getAttendees());
            event.setOrganizer(dto.getOrganizer());
            event.setIsAllDay(dto.getIsAllDay() != null ? dto.getIsAllDay() : false);
            event.setReminderMinutes(dto.getReminderMinutes() != null ? dto.getReminderMinutes() : 15);
            event.setMeetingLink(dto.getMeetingLink());
            event.setStatus("confirmed");
            
            calendarEventService.createCalendarEvent(event);
            count++;
        }
        return count;
    }

    @Override
    public void logWebhookEvent(String eventType, String userId, String payload, String status, String errorMessage) {
        WebhookEvent event = new WebhookEvent();
        event.setEventType(eventType);
        event.setUserId(userId);
        event.setPayload(payload);
        event.setStatus(status);
        event.setErrorMessage(errorMessage);
        webhookEventRepository.save(event);
    }
}
