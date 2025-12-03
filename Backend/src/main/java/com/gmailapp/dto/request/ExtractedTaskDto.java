package com.gmailapp.dto.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ExtractedTaskDto {
    private String title;
    private String description;
    private LocalDateTime dueDate;
    private String priority; // "high", "medium", "low"
    private String estimatedTime;
    private String tags; // Comma-separated
}
