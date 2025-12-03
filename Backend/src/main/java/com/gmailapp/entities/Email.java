package com.gmailapp.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "emails", indexes = {
    @Index(name = "idx_user_received_at", columnList = "user_id, received_at"),
    @Index(name = "idx_gmail_message_id", columnList = "gmail_message_id"),
    @Index(name = "idx_priority", columnList = "priority")
})
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Email {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "gmail_message_id", nullable = false)
    private String gmailMessageId;

    @Column(name = "thread_id")
    private String threadId;

    @Column(nullable = false, length = 1000)
    private String subject;

    @Column(columnDefinition = "TEXT")
    private String body;

    @Column(nullable = false)
    private String sender;

    @Column(name = "sender_name")
    private String senderName;

    @Column(name = "received_at", nullable = false)
    private LocalDateTime receivedAt;

    @Column(name = "has_attachments")
    private Boolean hasAttachments = false;

    @Column(name = "attachment_count")
    private Integer attachmentCount = 0;

    // Embedded AI Analysis (from n8n)
    @Column(name = "importance")
    private Double importance; // 0.0 - 10.0

    @Column(name = "urgency")
    private Double urgency; // 0.0 - 10.0

    @Column(name = "sentiment")
    private String sentiment; // "positive", "neutral", "negative"

    @Column(name = "topic")
    private String topic; // "meeting", "project_deadline", "invoice", etc.

    @Column(name = "ai_summary", length = 2000)
    private String aiSummary;

    @Column(name = "suggested_reply", columnDefinition = "TEXT")
    private String suggestedReply;

    @Column(name = "priority")
    private String priority; // "high", "medium", "low"

    // Status flags
    @Column(name = "is_read")
    private Boolean isRead = false;

    @Column(name = "is_starred")
    private Boolean isStarred = false;

    @Column(name = "is_archived")
    private Boolean isArchived = false;

    @Column(name = "is_deleted")
    private Boolean isDeleted = false;

    @OneToMany(mappedBy = "email", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Task> tasks = new ArrayList<>();

    @OneToMany(mappedBy = "email", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Bill> bills = new ArrayList<>();

    @OneToMany(mappedBy = "email", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<CalendarEvent> calendarEvents = new ArrayList<>();

    @OneToMany(mappedBy = "email", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<DraftReply> draftReplies = new ArrayList<>();

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    // Helper methods
    public void markAsRead() {
        this.isRead = true;
    }

    public void toggleStar() {
        this.isStarred = !this.isStarred;
    }

    public void archive() {
        this.isArchived = true;
    }

    public boolean isHighPriority() {
        return "high".equalsIgnoreCase(this.priority);
    }
}
