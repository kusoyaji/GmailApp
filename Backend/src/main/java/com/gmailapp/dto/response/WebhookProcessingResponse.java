package com.gmailapp.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class WebhookProcessingResponse {
    private Boolean success;
    private String message;
    private String webhookEventId;
    private Integer tasksCreated;
    private Integer billsCreated;
    private Integer eventsCreated;
    private Long processingTimeMs;
}
