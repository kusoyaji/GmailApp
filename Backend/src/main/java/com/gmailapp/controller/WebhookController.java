package com.gmailapp.controller;

import com.gmailapp.dto.request.N8nWebhookRequest;
import com.gmailapp.dto.response.WebhookProcessingResponse;
import com.gmailapp.exception.N8nWebhookValidationException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.gmailapp.services.WebhookProcessingService;
import com.gmailapp.util.N8nWebhookValidator;

@RestController
@RequestMapping("/api/webhooks/n8n")
public class WebhookController {

    private final WebhookProcessingService webhookProcessingService;
    private final N8nWebhookValidator webhookValidator;

    @Value("${n8n.webhook.enabled:true}")
    private boolean webhookEnabled;

    public WebhookController(WebhookProcessingService webhookProcessingService,
                            N8nWebhookValidator webhookValidator) {
        this.webhookProcessingService = webhookProcessingService;
        this.webhookValidator = webhookValidator;
    }

    @PostMapping("/process")
    public ResponseEntity<WebhookProcessingResponse> processWebhook(
            @Valid @RequestBody N8nWebhookRequest request,
            @RequestHeader(value = "X-N8N-Secret-Token", required = false) String secretToken,
            @RequestHeader(value = "X-N8N-Signature", required = false) String signature,
            @RequestHeader(value = "X-N8N-Timestamp", required = false) String timestamp,
            HttpServletRequest httpRequest) {

        if (!webhookEnabled) {
            return ResponseEntity.status(503).body(createErrorResponse("Webhook processing is disabled"));
        }

        // Validate webhook authenticity
        try {
            webhookValidator.validateWebhook(secretToken, signature, timestamp, request);
        } catch (N8nWebhookValidationException e) {
            return ResponseEntity.status(401).body(createErrorResponse(e.getMessage()));
        }

        // Get source IP
        String sourceIp = getClientIp(httpRequest);

        // Process webhook asynchronously
        WebhookProcessingResponse response = webhookProcessingService.processWebhook(request, sourceIp);
        
        return ResponseEntity.ok(response);
    }

    private String getClientIp(HttpServletRequest request) {
        String xForwardedFor = request.getHeader("X-Forwarded-For");
        if (xForwardedFor != null && !xForwardedFor.isEmpty()) {
            return xForwardedFor.split(",")[0].trim();
        }
        return request.getRemoteAddr();
    }

    private WebhookProcessingResponse createErrorResponse(String message) {
        WebhookProcessingResponse response = new WebhookProcessingResponse();
        response.setSuccess(false);
        response.setMessage(message);
        return response;
    }
}
