package com.gmailapp.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "bills", indexes = {
    @Index(name = "idx_user_status", columnList = "user_id, status"),
    @Index(name = "idx_due_date", columnList = "due_date"),
    @Index(name = "idx_vendor", columnList = "vendor")
})
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Bill {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "email_id")
    private Email email;

    @Column(nullable = false)
    private String vendor;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal amount;

    @Column(nullable = false)
    private String currency = "USD";

    @Column(name = "due_date")
    private LocalDate dueDate;

    @Column(name = "issue_date")
    private LocalDate issueDate;

    @Column(name = "invoice_number")
    private String invoiceNumber;

    @Column(name = "status", nullable = false)
    private String status = "unpaid"; // "unpaid", "paid", "overdue", "cancelled"

    @Column(name = "category")
    private String category; // "cloud_services", "utilities", "subscription", etc.

    @Column(name = "payment_method")
    private String paymentMethod; // "credit_card", "bank_transfer", "paypal"

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "is_recurring")
    private Boolean isRecurring = false;

    @Column(name = "recurring_period")
    private String recurringPeriod; // "monthly", "yearly", "quarterly"

    @Column(name = "paid_at")
    private LocalDateTime paidAt;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    // Helper methods
    public void markAsPaid() {
        this.status = "paid";
        this.paidAt = LocalDateTime.now();
    }

    public boolean isOverdue() {
        return dueDate != null && 
               !"paid".equalsIgnoreCase(status) && 
               LocalDate.now().isAfter(dueDate);
    }

    public void checkAndUpdateOverdue() {
        if (isOverdue() && "unpaid".equalsIgnoreCase(status)) {
            this.status = "overdue";
        }
    }
}
