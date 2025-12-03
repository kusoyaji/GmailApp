package com.gmailapp.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DashboardSummaryResponse {
    private Long totalEmails;
    private Long unreadEmails;
    private Long highPriorityEmails;
    private Long pendingTasks;
    private Long overdueTasks;
    private Long unpaidBills;
    private Long upcomingEvents;
    
    private List<EmailResponse> recentEmails;
    private List<TaskResponse> urgentTasks;
    private List<BillResponse> upcomingBills;
    private List<CalendarEventResponse> todayEvents;
}
