package com.gmailapp.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "tasks", indexes = {
    @Index(name = "idx_user_status", columnList = "user_id, status"),
    @Index(name = "idx_due_date", columnList = "due_date"),
    @Index(name = "idx_priority", columnList = "priority")
})
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Task {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "email_id")
    private Email email; // Nullable - can be manually created

    @Column(nullable = false, length = 500)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "due_date")
    private LocalDateTime dueDate;

    @Column(name = "priority")
    private String priority; // "high", "medium", "low"

    @Column(name = "status", nullable = false)
    private String status = "pending"; // "pending", "in_progress", "completed", "cancelled"

    @Column(name = "estimated_time")
    private String estimatedTime; // "2 hours", "30 minutes"

    @Column(name = "tags")
    private String tags; // Comma-separated tags

    @Column(name = "completed_at")
    private LocalDateTime completedAt;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    // Helper methods
    public void complete() {
        this.status = "completed";
        this.completedAt = LocalDateTime.now();
    }

    public boolean isOverdue() {
        return dueDate != null && 
               !"completed".equalsIgnoreCase(status) && 
               LocalDateTime.now().isAfter(dueDate);
    }

    public boolean isHighPriority() {
        return "high".equalsIgnoreCase(this.priority);
    }
}
