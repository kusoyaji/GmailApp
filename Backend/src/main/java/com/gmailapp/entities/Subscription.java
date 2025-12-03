package com.gmailapp.entities;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "subscriptions")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Subscription {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false, unique = true)
    private String name; // "Entry", "Mid", "High", "Enterprise"

    @Column(nullable = false)
    private String tier; // "ENTRY", "MID", "HIGH", "ENTERPRISE"

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    @Column(nullable = false)
    private String currency = "USD";

    @Column(name = "billing_period")
    private String billingPeriod = "MONTHLY"; // MONTHLY, YEARLY

    // Feature flags
    @Column(name = "max_emails_per_month")
    private Integer maxEmailsPerMonth;

    @Column(name = "auto_categorization_enabled")
    private Boolean autoCategorization = true;

    @Column(name = "task_extraction_enabled")
    private Boolean taskExtraction = true;

    @Column(name = "bill_extraction_enabled")
    private Boolean billExtraction = true;

    @Column(name = "calendar_extraction_enabled")
    private Boolean calendarExtraction = true;

    @Column(name = "draft_replies_enabled")
    private Boolean draftReplies = false;

    @Column(name = "auto_send_replies_enabled")
    private Boolean autoSendReplies = false;

    @Column(name = "analytics_enabled")
    private Boolean analytics = false;

    @Column(name = "priority_support")
    private Boolean prioritySupport = false;

    @Column(name = "is_active")
    private Boolean isActive = true;

    @OneToMany(mappedBy = "subscription", fetch = FetchType.LAZY)
    private List<User> users = new ArrayList<>();

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
