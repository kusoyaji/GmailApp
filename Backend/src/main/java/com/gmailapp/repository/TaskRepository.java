package com.gmailapp.repository;


import com.gmailapp.entities.Task;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, String> {

    Page<Task> findByUserId(String userId, Pageable pageable);

    Page<Task> findByUserIdAndStatus(String userId, String status, Pageable pageable);

    Long countByUserIdAndStatus(String userId, String status);

    @Query("SELECT t FROM Task t WHERE t.user.id = :userId AND t.status != 'completed' AND t.dueDate < :now ORDER BY t.dueDate ASC")
    List<Task> findOverdueTasks(@Param("userId") String userId, @Param("now") LocalDateTime now, Pageable pageable);

    @Query("SELECT t FROM Task t WHERE t.user.id = :userId AND t.priority = 'high' AND t.status = 'pending' ORDER BY t.dueDate ASC")
    List<Task> findUrgentTasks(@Param("userId") String userId, Pageable pageable);

    @Query("SELECT COUNT(t) FROM Task t WHERE t.user.id = :userId AND t.status != 'completed' AND t.dueDate < :now")
    Long countOverdueTasks(@Param("userId") String userId, @Param("now") LocalDateTime now);

    List<Task> findByUserIdAndDueDateBetween(String userId, LocalDateTime start, LocalDateTime end);

    List<Task> findByEmailId(String emailId);
}
