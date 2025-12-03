package com.gmailapp.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "webhook_events", indexes = {
    @Index(name = "idx_event_type", columnList = "event_type"),
    @Index(name = "idx_status", columnList = "status"),
    @Index(name = "idx_user_id", columnList = "user_id"),
    @Index(name = "idx_created_at", columnList = "created_at")
})
@Data
@NoArgsConstructor
@AllArgsConstructor
public class WebhookEvent {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(name = "event_type", nullable = false)
    private String eventType; // "EMAIL_PROCESSED", "TASK_EXTRACTED", etc.

    @Column(name = "user_id")
    private String userId;

    @Column(name = "email_id")
    private String emailId;

    @Column(name = "payload", columnDefinition = "TEXT")
    private String payload; // JSON payload received

    @Column(name = "status", nullable = false)
    private String status; // "RECEIVED", "PROCESSING", "SUCCESS", "FAILED"

    @Column(name = "error_message", columnDefinition = "TEXT")
    private String errorMessage;

    @Column(name = "processing_time_ms")
    private Long processingTimeMs;

    @Column(name = "source_ip")
    private String sourceIp;

    @Column(name = "signature_valid")
    private Boolean signatureValid;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "processed_at")
    private LocalDateTime processedAt;

    // Helper methods
    public void markAsProcessing() {
        this.status = "PROCESSING";
    }

    public void markAsSuccess(long processingTime) {
        this.status = "SUCCESS";
        this.processedAt = LocalDateTime.now();
        this.processingTimeMs = processingTime;
    }

    public void markAsFailed(String error) {
        this.status = "FAILED";
        this.processedAt = LocalDateTime.now();
        this.errorMessage = error;
    }

    public boolean isSuccessful() {
        return "SUCCESS".equals(status);
    }
}
