package com.gmailapp.services;

public interface NotificationService {

    void sendEmailNotification(String userId, String subject, String message);

    void sendPushNotification(String userId, String title, String message);

    void sendFollowUpNotification(String followUpId);

    void sendBillDueNotification(String billId);

    void sendTaskDueNotification(String taskId);
}
