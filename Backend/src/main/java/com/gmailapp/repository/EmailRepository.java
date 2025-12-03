package com.gmailapp.repository;


import com.gmailapp.entities.Email;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface EmailRepository extends JpaRepository<Email, String> {

    Page<Email> findByUserIdAndIsDeletedFalse(String userId, Pageable pageable);

    Page<Email> findByUserIdAndIsArchivedFalseAndIsDeletedFalse(String userId, Pageable pageable);

    Optional<Email> findByGmailMessageId(String gmailMessageId);

    Long countByUserIdAndIsDeletedFalse(String userId);

    Long countByUserIdAndIsReadFalseAndIsDeletedFalse(String userId);

    Long countByUserIdAndPriorityAndIsDeletedFalse(String userId, String priority);

    @Query("SELECT e FROM Email e WHERE e.user.id = :userId AND e.isDeleted = false ORDER BY e.receivedAt DESC")
    List<Email> findRecentEmailsByUserId(@Param("userId") String userId, Pageable pageable);

    @Query("SELECT e FROM Email e WHERE e.user.id = :userId AND e.priority = 'high' AND e.isRead = false AND e.isDeleted = false ORDER BY e.receivedAt DESC")
    List<Email> findHighPriorityUnreadEmails(@Param("userId") String userId, Pageable pageable);

    @Query("SELECT e FROM Email e WHERE e.user.id = :userId AND e.receivedAt BETWEEN :startDate AND :endDate AND e.isDeleted = false")
    List<Email> findEmailsByDateRange(@Param("userId") String userId, 
                                      @Param("startDate") LocalDateTime startDate, 
                                      @Param("endDate") LocalDateTime endDate);

    List<Email> findByUserIdAndIsStarredTrueAndIsDeletedFalse(String userId, Pageable pageable);
}
