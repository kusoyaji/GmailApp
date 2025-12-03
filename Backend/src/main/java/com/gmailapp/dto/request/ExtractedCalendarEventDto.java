package com.gmailapp.dto.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ExtractedCalendarEventDto {
    private String title;
    private String description;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private String location;
    private String locationType; // "physical", "online", "phone"
    private String attendees; // Comma-separated emails
    private String organizer;
    private Boolean isAllDay;
    private Integer reminderMinutes;
    private String meetingLink;
}
