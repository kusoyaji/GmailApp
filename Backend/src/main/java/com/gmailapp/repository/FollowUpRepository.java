package com.gmailapp.repository;


import com.gmailapp.entities.FollowUp;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface FollowUpRepository extends JpaRepository<FollowUp, String> {

    List<FollowUp> findByUserIdAndIsCompletedFalse(String userId);

    @Query("SELECT f FROM FollowUp f WHERE f.user.id = :userId AND f.isCompleted = false AND f.scheduledAt <= :now ORDER BY f.scheduledAt ASC")
    List<FollowUp> findDueFollowUps(@Param("userId") String userId, @Param("now") LocalDateTime now);

    @Query("SELECT f FROM FollowUp f WHERE f.isCompleted = false AND f.scheduledAt <= :now AND f.notificationSent = false")
    List<FollowUp> findFollowUpsNeedingNotification(@Param("now") LocalDateTime now);

    List<FollowUp> findByEmailId(String emailId);

    List<FollowUp> findByTaskId(String taskId);
}
