package com.gmailapp.entities;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "user_settings")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserSettings {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "timezone", nullable = false)
    private String timezone = "UTC";

    @Column(name = "email_notifications_enabled")
    private Boolean emailNotificationsEnabled = true;

    @Column(name = "push_notifications_enabled")
    private Boolean pushNotificationsEnabled = true;

    @Column(name = "digest_frequency")
    private String digestFrequency = "DAILY"; // DAILY, WEEKLY, NONE

    @Column(name = "digest_time")
    private String digestTime = "09:00"; // HH:mm format

    @Column(name = "auto_categorize_emails")
    private Boolean autoCategorizeEmails = true;

    @Column(name = "auto_extract_tasks")
    private Boolean autoExtractTasks = true;

    @Column(name = "auto_extract_bills")
    private Boolean autoExtractBills = true;

    @Column(name = "auto_extract_calendar_events")
    private Boolean autoExtractCalendarEvents = true;

    @Column(name = "language")
    private String language = "en";

    @Column(name = "date_format")
    private String dateFormat = "yyyy-MM-dd";

    @Column(name = "time_format")
    private String timeFormat = "HH:mm";

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
