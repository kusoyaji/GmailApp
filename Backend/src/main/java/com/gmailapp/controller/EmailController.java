package com.gmailapp.controller;

import com.gmailapp.dto.response.DashboardSummaryResponse;
import com.gmailapp.dto.response.EmailResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import com.gmailapp.services.EmailService;
import com.gmailapp.services.UserService;

@RestController
@RequestMapping("/api/emails")
public class EmailController {

    private final EmailService emailService;
    private final UserService userService;

    public EmailController(EmailService emailService, UserService userService) {
        this.emailService = emailService;
        this.userService = userService;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardSummaryResponse> getDashboard(
            @AuthenticationPrincipal UserDetails userDetails) {
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        DashboardSummaryResponse summary = emailService.getDashboardSummary(userId);
        return ResponseEntity.ok(summary);
    }

    @GetMapping
    public ResponseEntity<Page<EmailResponse>> getEmails(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "receivedAt") String sortBy,
            @RequestParam(defaultValue = "DESC") String sortDirection) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        Sort sort = sortDirection.equalsIgnoreCase("ASC") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Page<EmailResponse> emails = emailService.getUserEmails(userId, PageRequest.of(page, size, sort));
        
        return ResponseEntity.ok(emails);
    }

    @GetMapping("/{id}")
    public ResponseEntity<EmailResponse> getEmail(
            @PathVariable String id,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        EmailResponse email = emailService.getEmailById(id, userId);
        return ResponseEntity.ok(email);
    }

    @PatchMapping("/{id}/read")
    public ResponseEntity<Void> markAsRead(
            @PathVariable String id,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        emailService.markAsRead(id, userId);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/star")
    public ResponseEntity<Void> toggleStar(
            @PathVariable String id,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        emailService.toggleStar(id, userId);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/archive")
    public ResponseEntity<Void> archiveEmail(
            @PathVariable String id,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        emailService.archiveEmail(id, userId);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEmail(
            @PathVariable String id,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        emailService.deleteEmail(id, userId);
        return ResponseEntity.noContent().build();
    }
}
