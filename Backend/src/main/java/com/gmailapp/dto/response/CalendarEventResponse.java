package com.gmailapp.dto.response;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CalendarEventResponse {
    private String id;
    private String emailId;
    private String title;
    private String description;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private String location;
    private String locationType;
    private String attendees;
    private String organizer;
    private Boolean isAllDay;
    private Integer reminderMinutes;
    private String meetingLink;
    private String status;
    private LocalDateTime createdAt;
    private Boolean isUpcoming;
    private Boolean isPast;
}
