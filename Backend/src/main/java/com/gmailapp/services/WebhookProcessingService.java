package com.gmailapp.services;

import com.gmailapp.dto.request.N8nWebhookRequest;
import com.gmailapp.dto.response.WebhookProcessingResponse;

public interface WebhookProcessingService {

    WebhookProcessingResponse processWebhook(N8nWebhookRequest request, String sourceIp);

    void logWebhookEvent(String eventType, String userId, String payload, String status, String errorMessage);
}
