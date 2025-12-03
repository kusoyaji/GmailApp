package com.gmailapp.dto.response;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BillResponse {
    private String id;
    private String emailId;
    private String vendor;
    private BigDecimal amount;
    private String currency;
    private LocalDate dueDate;
    private LocalDate issueDate;
    private String invoiceNumber;
    private String status;
    private String category;
    private String description;
    private Boolean isRecurring;
    private String recurringPeriod;
    private LocalDateTime paidAt;
    private LocalDateTime createdAt;
    private Boolean isOverdue;
}
