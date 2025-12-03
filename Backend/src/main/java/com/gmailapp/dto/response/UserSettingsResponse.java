package com.gmailapp.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserSettingsResponse {
    private String id;
    private String timezone;
    private Boolean emailNotificationsEnabled;
    private Boolean pushNotificationsEnabled;
    private String digestFrequency;
    private String digestTime;
    private Boolean autoCategorizeEmails;
    private Boolean autoExtractTasks;
    private Boolean autoExtractBills;
    private Boolean autoExtractCalendarEvents;
    private String language;
    private String dateFormat;
    private String timeFormat;
}
