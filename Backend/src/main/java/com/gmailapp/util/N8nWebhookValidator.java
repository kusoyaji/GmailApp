package com.gmailapp.util;

import com.gmailapp.dto.request.N8nWebhookRequest;
import com.gmailapp.exception.N8nWebhookValidationException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.InvalidKeyException;
import java.security.NoSuchAlgorithmException;
import java.util.Base64;

@Component
public class N8nWebhookValidator {

    @Value("${n8n.webhook.secret:}")
    private String webhookSecret;

    public void validateWebhook(String secretToken, String signature, String timestamp, N8nWebhookRequest request) {
        // Validate secret token
        if (webhookSecret != null && !webhookSecret.isEmpty()) {
            if (secretToken == null || !secretToken.equals(webhookSecret)) {
                throw new N8nWebhookValidationException("Invalid secret token");
            }
        }

        // Validate signature if provided
        if (signature != null && !signature.isEmpty()) {
            validateSignature(signature, request, timestamp);
        }

        // Validate timestamp to prevent replay attacks (optional, within 5 minutes)
        if (timestamp != null && !timestamp.isEmpty()) {
            validateTimestamp(timestamp);
        }
    }

    private void validateSignature(String signature, N8nWebhookRequest request, String timestamp) {
        try {
            String payload = request.toString() + timestamp;
            String expectedSignature = generateSignature(payload);
            if (!signature.equals(expectedSignature)) {
                throw new N8nWebhookValidationException("Invalid webhook signature");
            }
        } catch (NoSuchAlgorithmException | InvalidKeyException e) {
            throw new N8nWebhookValidationException("Failed to validate webhook signature: " + e.getMessage());
        }
    }

    private void validateTimestamp(String timestamp) {
        try {
            long requestTime = Long.parseLong(timestamp);
            long currentTime = System.currentTimeMillis() / 1000; // Current time in seconds
            long timeDifference = Math.abs(currentTime - requestTime);
            
            // Allow 5 minutes (300 seconds) tolerance
            if (timeDifference > 300) {
                throw new N8nWebhookValidationException("Webhook timestamp expired");
            }
        } catch (NumberFormatException e) {
            throw new N8nWebhookValidationException("Invalid timestamp format");
        }
    }

    private String generateSignature(String payload) throws NoSuchAlgorithmException, InvalidKeyException {
        Mac sha256Hmac = Mac.getInstance("HmacSHA256");
        SecretKeySpec secretKey = new SecretKeySpec(webhookSecret.getBytes(StandardCharsets.UTF_8), "HmacSHA256");
        sha256Hmac.init(secretKey);
        byte[] signedBytes = sha256Hmac.doFinal(payload.getBytes(StandardCharsets.UTF_8));
        return Base64.getEncoder().encodeToString(signedBytes);
    }
}
