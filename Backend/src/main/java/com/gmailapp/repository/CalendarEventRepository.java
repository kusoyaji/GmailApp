package com.gmailapp.repository;


import com.gmailapp.entities.CalendarEvent;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface CalendarEventRepository extends JpaRepository<CalendarEvent, String> {

    Page<CalendarEvent> findByUserId(String userId, Pageable pageable);

    @Query("SELECT ce FROM CalendarEvent ce WHERE ce.user.id = :userId AND ce.startTime >= :now ORDER BY ce.startTime ASC")
    List<CalendarEvent> findUpcomingEvents(@Param("userId") String userId, @Param("now") LocalDateTime now, Pageable pageable);

    @Query("SELECT ce FROM CalendarEvent ce WHERE ce.user.id = :userId AND ce.startTime BETWEEN :startDate AND :endDate ORDER BY ce.startTime ASC")
    List<CalendarEvent> findEventsByDateRange(@Param("userId") String userId, 
                                               @Param("startDate") LocalDateTime startDate, 
                                               @Param("endDate") LocalDateTime endDate);

    @Query("SELECT COUNT(ce) FROM CalendarEvent ce WHERE ce.user.id = :userId AND ce.startTime BETWEEN :startDate AND :endDate AND ce.status != 'cancelled'")
    Long countEventsBetween(@Param("userId") String userId, 
                           @Param("startDate") LocalDateTime startDate, 
                           @Param("endDate") LocalDateTime endDate);

    List<CalendarEvent> findByEmailId(String emailId);

    @Query("SELECT ce FROM CalendarEvent ce WHERE ce.user.id = :userId AND ce.startTime <= :now AND ce.endTime >= :now AND ce.status = 'confirmed'")
    List<CalendarEvent> findOngoingEvents(@Param("userId") String userId, @Param("now") LocalDateTime now);
}
