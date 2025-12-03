package com.gmailapp.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "draft_replies", indexes = {
    @Index(name = "idx_email_id", columnList = "email_id"),
    @Index(name = "idx_is_sent", columnList = "is_sent")
})
@Data
@NoArgsConstructor
@AllArgsConstructor
public class DraftReply {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "email_id", nullable = false)
    private Email email;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String content;

    @Column(name = "is_approved")
    private Boolean isApproved = false;

    @Column(name = "is_sent")
    private Boolean isSent = false;

    @Column(name = "tone")
    private String tone; // "professional", "friendly", "formal", "casual"

    @Column(name = "confidence_score")
    private Double confidenceScore; // AI confidence in this reply

    @Column(name = "sent_at")
    private LocalDateTime sentAt;

    @Column(name = "approved_by_user_at")
    private LocalDateTime approvedByUserAt;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    // Helper methods
    public void approve() {
        this.isApproved = true;
        this.approvedByUserAt = LocalDateTime.now();
    }

    public void markAsSent() {
        this.isSent = true;
        this.sentAt = LocalDateTime.now();
    }
}
