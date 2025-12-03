package com.gmailapp.controller;

import com.gmailapp.dto.response.TaskResponse;
import com.gmailapp.entities.Task;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import com.gmailapp.services.TaskService;
import com.gmailapp.services.UserService;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    private final TaskService taskService;
    private final UserService userService;

    public TaskController(TaskService taskService, UserService userService) {
        this.taskService = taskService;
        this.userService = userService;
    }

    @GetMapping
    public ResponseEntity<Page<TaskResponse>> getTasks(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String status) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        Page<TaskResponse> tasks;
        
        if (status != null) {
            tasks = taskService.getTasksByStatus(userId, status, PageRequest.of(page, size, Sort.by("dueDate").ascending()));
        } else {
            tasks = taskService.getUserTasks(userId, PageRequest.of(page, size, Sort.by("createdAt").descending()));
        }
        
        return ResponseEntity.ok(tasks);
    }

    @GetMapping("/overdue")
    public ResponseEntity<List<TaskResponse>> getOverdueTasks(@AuthenticationPrincipal UserDetails userDetails) {
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        List<TaskResponse> tasks = taskService.getOverdueTasks(userId);
        return ResponseEntity.ok(tasks);
    }

    @GetMapping("/{id}")
    public ResponseEntity<TaskResponse> getTask(
            @PathVariable String id,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        TaskResponse task = taskService.getTaskById(id, userId);
        return ResponseEntity.ok(task);
    }

    @PostMapping
    public ResponseEntity<Task> createTask(
            @RequestBody Task task,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        task.setUser(userService.getUserById(userId));
        Task createdTask = taskService.createTask(task);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdTask);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Void> updateTask(
            @PathVariable String id,
            @RequestBody Task task,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        taskService.updateTask(id, userId, task);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/complete")
    public ResponseEntity<Void> completeTask(
            @PathVariable String id,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        taskService.completeTask(id, userId);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(
            @PathVariable String id,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        taskService.deleteTask(id, userId);
        return ResponseEntity.noContent().build();
    }
}
