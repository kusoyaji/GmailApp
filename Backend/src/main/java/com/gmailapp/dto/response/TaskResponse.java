package com.gmailapp.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TaskResponse {
    private String id;
    private String emailId;
    private String title;
    private String description;
    private LocalDateTime dueDate;
    private String priority;
    private String status;
    private String estimatedTime;
    private String tags;
    private LocalDateTime completedAt;
    private LocalDateTime createdAt;
    private Boolean isOverdue;
}
