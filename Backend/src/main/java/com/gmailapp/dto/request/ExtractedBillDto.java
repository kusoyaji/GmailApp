package com.gmailapp.dto.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ExtractedBillDto {
    private String vendor;
    private BigDecimal amount;
    private String currency;
    private LocalDate dueDate;
    private LocalDate issueDate;
    private String invoiceNumber;
    private String category;
    private String description;
    private Boolean isRecurring;
    private String recurringPeriod;
}
