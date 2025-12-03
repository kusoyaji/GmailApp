package com.gmailapp.services;

import com.gmailapp.dto.response.BillResponse;
import com.gmailapp.entities.Bill;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface BillService {

    Bill createBill(Bill bill);

    BillResponse getBillById(String billId, String userId);

    Page<BillResponse> getUserBills(String userId, Pageable pageable);

    Page<BillResponse> getBillsByStatus(String userId, String status, Pageable pageable);

    List<BillResponse> getUpcomingBills(String userId, int daysAhead);

    void markAsPaid(String billId, String userId);

    void updateBill(String billId, String userId, Bill updatedBill);

    void deleteBill(String billId, String userId);
}
