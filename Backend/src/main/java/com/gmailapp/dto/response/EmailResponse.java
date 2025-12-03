package com.gmailapp.dto.response;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class EmailResponse {
    private String id;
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
    
    // Status
    private Boolean isRead;
    private Boolean isStarred;
    private Boolean isArchived;
    
    private LocalDateTime createdAt;
}
