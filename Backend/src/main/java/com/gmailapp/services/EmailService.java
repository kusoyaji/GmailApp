package com.gmailapp.services;

import com.gmailapp.dto.response.DashboardSummaryResponse;
import com.gmailapp.dto.response.EmailResponse;
import com.gmailapp.dto.response.EmailResponse;
import com.gmailapp.entities.Email;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface EmailService {

    Email createEmail(Email email);

    EmailResponse getEmailById(String emailId, String userId);

    Page<EmailResponse> getUserEmails(String userId, Pageable pageable);

    DashboardSummaryResponse getDashboardSummary(String userId);

    void markAsRead(String emailId, String userId);

    void toggleStar(String emailId, String userId);

    void archiveEmail(String emailId, String userId);

    void deleteEmail(String emailId, String userId);
}
