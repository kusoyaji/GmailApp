package com.gmailapp.services.impl;

import com.gmailapp.dto.response.*;
import com.gmailapp.entities.*;
import com.gmailapp.exception.ResourceNotFoundException;
import com.gmailapp.exception.UnauthorizedException;
import com.gmailapp.repository.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.gmailapp.*;
import com.gmailapp.services.EmailService;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class EmailServiceImpl implements EmailService {

    private final EmailRepository emailRepository;
    private final TaskRepository taskRepository;
    private final BillRepository billRepository;
    private final CalendarEventRepository calendarEventRepository;
    private final UserRepository userRepository;

    public EmailServiceImpl(EmailRepository emailRepository,
                           TaskRepository taskRepository,
                           BillRepository billRepository,
                           CalendarEventRepository calendarEventRepository,
                           UserRepository userRepository) {
        this.emailRepository = emailRepository;
        this.taskRepository = taskRepository;
        this.billRepository = billRepository;
        this.calendarEventRepository = calendarEventRepository;
        this.userRepository = userRepository;
    }

    @Override
    public Email createEmail(Email email) {
        return emailRepository.save(email);
    }

    @Override
    @Transactional(readOnly = true)
    public EmailResponse getEmailById(String emailId, String userId) {
        Email email = emailRepository.findById(emailId)
                .orElseThrow(() -> new ResourceNotFoundException("Email not found"));
        
        if (!email.getUser().getId().equals(userId)) {
            throw new UnauthorizedException("You don't have permission to access this email");
        }
        
        return mapToResponse(email);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<EmailResponse> getUserEmails(String userId, Pageable pageable) {
        Page<Email> emails = emailRepository.findByUserIdAndIsDeletedFalse(userId, pageable);
        return emails.map(this::mapToResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public DashboardSummaryResponse getDashboardSummary(String userId) {
        DashboardSummaryResponse summary = new DashboardSummaryResponse();
        
        // Email statistics
        summary.setTotalEmails(emailRepository.countByUserIdAndIsDeletedFalse(userId));
        summary.setUnreadEmails(emailRepository.countByUserIdAndIsReadFalseAndIsDeletedFalse(userId));
        summary.setHighPriorityEmails(emailRepository.countByUserIdAndPriorityAndIsDeletedFalse(userId, "high"));
        
        // Task statistics
        summary.setPendingTasks(taskRepository.countByUserIdAndStatus(userId, "pending"));
        summary.setOverdueTasks(taskRepository.countOverdueTasks(userId, LocalDateTime.now()));
        
        // Bill statistics
        summary.setUnpaidBills(billRepository.countByUserIdAndStatus(userId, "unpaid"));
        
        // Calendar statistics
        LocalDateTime startOfToday = LocalDate.now().atStartOfDay();
        LocalDateTime endOfToday = startOfToday.plusDays(1);
        summary.setUpcomingEvents(calendarEventRepository.countEventsBetween(userId, LocalDateTime.now(), endOfToday.plusDays(7)));
        
        // Recent emails
        List<Email> recentEmails = emailRepository.findRecentEmailsByUserId(userId, PageRequest.of(0, 5));
        summary.setRecentEmails(recentEmails.stream().map(this::mapToResponse).collect(Collectors.toList()));
        
        // Urgent tasks
        summary.setUrgentTasks(taskRepository.findUrgentTasks(userId, PageRequest.of(0, 5))
                .stream().map(this::mapTaskToResponse).collect(Collectors.toList()));
        
        // Upcoming bills
        summary.setUpcomingBills(billRepository.findUpcomingBills(userId, LocalDate.now(), LocalDate.now().plusDays(30), PageRequest.of(0, 5))
                .stream().map(this::mapBillToResponse).collect(Collectors.toList()));
        
        // Today's events
        summary.setTodayEvents(calendarEventRepository.findEventsByDateRange(userId, startOfToday, endOfToday)
                .stream().map(this::mapCalendarEventToResponse).collect(Collectors.toList()));
        
        return summary;
    }

    @Override
    public void markAsRead(String emailId, String userId) {
        Email email = getEmailAndVerifyOwnership(emailId, userId);
        email.markAsRead();
        emailRepository.save(email);
    }

    @Override
    public void toggleStar(String emailId, String userId) {
        Email email = getEmailAndVerifyOwnership(emailId, userId);
        email.toggleStar();
        emailRepository.save(email);
    }

    @Override
    public void archiveEmail(String emailId, String userId) {
        Email email = getEmailAndVerifyOwnership(emailId, userId);
        email.archive();
        emailRepository.save(email);
    }

    @Override
    public void deleteEmail(String emailId, String userId) {
        Email email = getEmailAndVerifyOwnership(emailId, userId);
        email.setIsDeleted(true);
        emailRepository.save(email);
    }

    private Email getEmailAndVerifyOwnership(String emailId, String userId) {
        Email email = emailRepository.findById(emailId)
                .orElseThrow(() -> new ResourceNotFoundException("Email not found"));
        
        if (!email.getUser().getId().equals(userId)) {
            throw new UnauthorizedException("You don't have permission to modify this email");
        }
        
        return email;
    }

    private EmailResponse mapToResponse(Email email) {
        EmailResponse response = new EmailResponse();
        response.setId(email.getId());
        response.setGmailMessageId(email.getGmailMessageId());
        response.setSubject(email.getSubject());
        response.setBody(email.getBody());
        response.setSender(email.getSender());
        response.setSenderName(email.getSenderName());
        response.setReceivedAt(email.getReceivedAt());
        response.setHasAttachments(email.getHasAttachments());
        response.setAttachmentCount(email.getAttachmentCount());
        response.setImportance(email.getImportance());
        response.setUrgency(email.getUrgency());
        response.setSentiment(email.getSentiment());
        response.setTopic(email.getTopic());
        response.setAiSummary(email.getAiSummary());
        response.setSuggestedReply(email.getSuggestedReply());
        response.setPriority(email.getPriority());
        response.setIsRead(email.getIsRead());
        response.setIsStarred(email.getIsStarred());
        response.setIsArchived(email.getIsArchived());
        response.setCreatedAt(email.getCreatedAt());
        return response;
    }

    private TaskResponse mapTaskToResponse(Task task) {
        TaskResponse response = new TaskResponse();
        response.setId(task.getId());
        response.setEmailId(task.getEmail() != null ? task.getEmail().getId() : null);
        response.setTitle(task.getTitle());
        response.setDescription(task.getDescription());
        response.setDueDate(task.getDueDate());
        response.setPriority(task.getPriority());
        response.setStatus(task.getStatus());
        response.setEstimatedTime(task.getEstimatedTime());
        response.setTags(task.getTags());
        response.setCompletedAt(task.getCompletedAt());
        response.setCreatedAt(task.getCreatedAt());
        response.setIsOverdue(task.isOverdue());
        return response;
    }

    private BillResponse mapBillToResponse(Bill bill) {
        BillResponse response = new BillResponse();
        response.setId(bill.getId());
        response.setEmailId(bill.getEmail() != null ? bill.getEmail().getId() : null);
        response.setVendor(bill.getVendor());
        response.setAmount(bill.getAmount());
        response.setCurrency(bill.getCurrency());
        response.setDueDate(bill.getDueDate());
        response.setIssueDate(bill.getIssueDate());
        response.setInvoiceNumber(bill.getInvoiceNumber());
        response.setStatus(bill.getStatus());
        response.setCategory(bill.getCategory());
        response.setDescription(bill.getDescription());
        response.setIsRecurring(bill.getIsRecurring());
        response.setRecurringPeriod(bill.getRecurringPeriod());
        response.setPaidAt(bill.getPaidAt());
        response.setCreatedAt(bill.getCreatedAt());
        response.setIsOverdue(bill.isOverdue());
        return response;
    }

    private CalendarEventResponse mapCalendarEventToResponse(CalendarEvent event) {
        CalendarEventResponse response = new CalendarEventResponse();
        response.setId(event.getId());
        response.setEmailId(event.getEmail() != null ? event.getEmail().getId() : null);
        response.setTitle(event.getTitle());
        response.setDescription(event.getDescription());
        response.setStartTime(event.getStartTime());
        response.setEndTime(event.getEndTime());
        response.setLocation(event.getLocation());
        response.setLocationType(event.getLocationType());
        response.setAttendees(event.getAttendees());
        response.setOrganizer(event.getOrganizer());
        response.setIsAllDay(event.getIsAllDay());
        response.setReminderMinutes(event.getReminderMinutes());
        response.setMeetingLink(event.getMeetingLink());
        response.setStatus(event.getStatus());
        response.setCreatedAt(event.getCreatedAt());
        response.setIsUpcoming(event.isUpcoming());
        response.setIsPast(event.isPast());
        return response;
    }
}
