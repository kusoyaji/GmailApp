package com.gmailapp.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class N8nWebhookRequest {

    @NotBlank(message = "Event type is required")
    private String eventType; // EMAIL_PROCESSED | TASK_EXTRACTED | BILL_EXTRACTED | CALENDAR_EVENT_EXTRACTED

    @NotBlank(message = "User ID is required")
    private String userId;

    @NotNull(message = "Timestamp is required")
    private LocalDateTime timestamp;

    // Email data
    private EmailData email;

    // Extracted data
    private List<ExtractedTaskDto> extractedTasks = new ArrayList<>();
    private List<ExtractedBillDto> extractedBills = new ArrayList<>();
    private List<ExtractedCalendarEventDto> extractedCalendarEvents = new ArrayList<>();

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class EmailData {
        private String emailId;
        private String gmailMessageId;
        private String subject;
        private String body;
        private String sender;
        private String senderName;
        private LocalDateTime receivedAt;
        private Boolean hasAttachments;
        private Integer attachmentCount;
        
        // AI Analysis
        private Double importance;
        private Double urgency;
        private String sentiment;
        private String topic;
        private String aiSummary;
        private String suggestedReply;
        private String priority;
    }
}
