package com.gmailapp.repository;

import com.gmailapp.entities.WebhookEvent;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface WebhookEventRepository extends JpaRepository<WebhookEvent, String> {

    Page<WebhookEvent> findByEventType(String eventType, Pageable pageable);

    Page<WebhookEvent> findByStatus(String status, Pageable pageable);

    Page<WebhookEvent> findByUserId(String userId, Pageable pageable);

    @Query("SELECT we FROM WebhookEvent we WHERE we.status = 'FAILED' AND we.createdAt >= :since ORDER BY we.createdAt DESC")
    List<WebhookEvent> findRecentFailures(@Param("since") LocalDateTime since);

    @Query("SELECT we FROM WebhookEvent we WHERE we.userId = :userId AND we.createdAt BETWEEN :startDate AND :endDate ORDER BY we.createdAt DESC")
    List<WebhookEvent> findByUserIdAndDateRange(@Param("userId") String userId, 
                                                 @Param("startDate") LocalDateTime startDate, 
                                                 @Param("endDate") LocalDateTime endDate);

    Long countByStatusAndCreatedAtAfter(String status, LocalDateTime since);

    @Query("SELECT AVG(we.processingTimeMs) FROM WebhookEvent we WHERE we.status = 'SUCCESS' AND we.createdAt >= :since")
    Double getAverageProcessingTime(@Param("since") LocalDateTime since);
}
