package com.gmailapp.services;

import com.gmailapp.dto.response.TaskResponse;
import com.gmailapp.entities.Task;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface TaskService {

    Task createTask(Task task);

    TaskResponse getTaskById(String taskId, String userId);

    Page<TaskResponse> getUserTasks(String userId, Pageable pageable);

    Page<TaskResponse> getTasksByStatus(String userId, String status, Pageable pageable);

    List<TaskResponse> getOverdueTasks(String userId);

    void completeTask(String taskId, String userId);

    void updateTask(String taskId, String userId, Task updatedTask);

    void deleteTask(String taskId, String userId);
}
