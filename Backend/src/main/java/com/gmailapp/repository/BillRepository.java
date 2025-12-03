package com.gmailapp.repository;

import com.gmailapp.entities.Bill;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface BillRepository extends JpaRepository<Bill, String> {

    Page<Bill> findByUserId(String userId, Pageable pageable);

    Page<Bill> findByUserIdAndStatus(String userId, String status, Pageable pageable);

    Long countByUserIdAndStatus(String userId, String status);

    @Query("SELECT b FROM Bill b WHERE b.user.id = :userId AND b.status = 'unpaid' AND b.dueDate BETWEEN :startDate AND :endDate ORDER BY b.dueDate ASC")
    List<Bill> findUpcomingBills(@Param("userId") String userId, 
                                  @Param("startDate") LocalDate startDate, 
                                  @Param("endDate") LocalDate endDate, 
                                  Pageable pageable);

    @Query("SELECT b FROM Bill b WHERE b.user.id = :userId AND b.status != 'paid' AND b.dueDate < :today")
    List<Bill> findOverdueBills(@Param("userId") String userId, @Param("today") LocalDate today);

    List<Bill> findByUserIdAndIsRecurringTrue(String userId);

    List<Bill> findByEmailId(String emailId);

    @Query("SELECT SUM(b.amount) FROM Bill b WHERE b.user.id = :userId AND b.status = :status AND b.currency = :currency")
    Double sumAmountByUserIdAndStatusAndCurrency(@Param("userId") String userId, 
                                                  @Param("status") String status, 
                                                  @Param("currency") String currency);
}
