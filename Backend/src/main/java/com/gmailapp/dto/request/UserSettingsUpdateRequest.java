package com.gmailapp.dto.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserSettingsUpdateRequest {
    private String timezone;
    private Boolean emailNotificationsEnabled;
    private Boolean pushNotificationsEnabled;
    private String digestFrequency; // DAILY, WEEKLY, NONE
    private String digestTime; // HH:mm
    private Boolean autoCategorizeEmails;
    private Boolean autoExtractTasks;
    private Boolean autoExtractBills;
    private Boolean autoExtractCalendarEvents;
    private String language;
    private String dateFormat;
    private String timeFormat;
}
