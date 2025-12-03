package com.gmailapp.services.impl;

import com.gmailapp.dto.response.TaskResponse;
import com.gmailapp.entities.Task;
import com.gmailapp.exception.ResourceNotFoundException;
import com.gmailapp.exception.UnauthorizedException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.gmailapp.repository.TaskRepository;
import com.gmailapp.services.TaskService;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class TaskServiceImpl implements TaskService {

    private final TaskRepository taskRepository;

    public TaskServiceImpl(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    @Override
    public Task createTask(Task task) {
        return taskRepository.save(task);
    }

    @Override
    @Transactional(readOnly = true)
    public TaskResponse getTaskById(String taskId, String userId) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found"));
        
        if (!task.getUser().getId().equals(userId)) {
            throw new UnauthorizedException("You don't have permission to access this task");
        }
        
        return mapToResponse(task);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<TaskResponse> getUserTasks(String userId, Pageable pageable) {
        return taskRepository.findByUserId(userId, pageable).map(this::mapToResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<TaskResponse> getTasksByStatus(String userId, String status, Pageable pageable) {
        return taskRepository.findByUserIdAndStatus(userId, status, pageable).map(this::mapToResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public List<TaskResponse> getOverdueTasks(String userId) {
        List<Task> overdueTasks = taskRepository.findOverdueTasks(userId, LocalDateTime.now(), PageRequest.of(0, 50));
        return overdueTasks.stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    @Override
    public void completeTask(String taskId, String userId) {
        Task task = getTaskAndVerifyOwnership(taskId, userId);
        task.complete();
        taskRepository.save(task);
    }

    @Override
    public void updateTask(String taskId, String userId, Task updatedTask) {
        Task task = getTaskAndVerifyOwnership(taskId, userId);
        
        if (updatedTask.getTitle() != null) task.setTitle(updatedTask.getTitle());
        if (updatedTask.getDescription() != null) task.setDescription(updatedTask.getDescription());
        if (updatedTask.getDueDate() != null) task.setDueDate(updatedTask.getDueDate());
        if (updatedTask.getPriority() != null) task.setPriority(updatedTask.getPriority());
        if (updatedTask.getStatus() != null) task.setStatus(updatedTask.getStatus());
        if (updatedTask.getEstimatedTime() != null) task.setEstimatedTime(updatedTask.getEstimatedTime());
        if (updatedTask.getTags() != null) task.setTags(updatedTask.getTags());
        
        taskRepository.save(task);
    }

    @Override
    public void deleteTask(String taskId, String userId) {
        Task task = getTaskAndVerifyOwnership(taskId, userId);
        taskRepository.delete(task);
    }

    private Task getTaskAndVerifyOwnership(String taskId, String userId) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found"));
        
        if (!task.getUser().getId().equals(userId)) {
            throw new UnauthorizedException("You don't have permission to modify this task");
        }
        
        return task;
    }

    private TaskResponse mapToResponse(Task task) {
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
}
