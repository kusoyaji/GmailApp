package com.gmailapp.services.impl;

import com.gmailapp.dto.response.BillResponse;
import com.gmailapp.entities.Bill;
import com.gmailapp.exception.ResourceNotFoundException;
import com.gmailapp.exception.UnauthorizedException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.gmailapp.repository.BillRepository;
import com.gmailapp.services.BillService;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class BillServiceImpl implements BillService {

    private final BillRepository billRepository;

    public BillServiceImpl(BillRepository billRepository) {
        this.billRepository = billRepository;
    }

    @Override
    public Bill createBill(Bill bill) {
        return billRepository.save(bill);
    }

    @Override
    @Transactional(readOnly = true)
    public BillResponse getBillById(String billId, String userId) {
        Bill bill = billRepository.findById(billId)
                .orElseThrow(() -> new ResourceNotFoundException("Bill not found"));
        
        if (!bill.getUser().getId().equals(userId)) {
            throw new UnauthorizedException("You don't have permission to access this bill");
        }
        
        return mapToResponse(bill);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<BillResponse> getUserBills(String userId, Pageable pageable) {
        return billRepository.findByUserId(userId, pageable).map(this::mapToResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<BillResponse> getBillsByStatus(String userId, String status, Pageable pageable) {
        return billRepository.findByUserIdAndStatus(userId, status, pageable).map(this::mapToResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public List<BillResponse> getUpcomingBills(String userId, int daysAhead) {
        LocalDate endDate = LocalDate.now().plusDays(daysAhead);
        List<Bill> bills = billRepository.findUpcomingBills(userId, LocalDate.now(), endDate, PageRequest.of(0, 50));
        return bills.stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    @Override
    public void markAsPaid(String billId, String userId) {
        Bill bill = getBillAndVerifyOwnership(billId, userId);
        bill.markAsPaid();
        billRepository.save(bill);
    }

    @Override
    public void updateBill(String billId, String userId, Bill updatedBill) {
        Bill bill = getBillAndVerifyOwnership(billId, userId);
        
        if (updatedBill.getVendor() != null) bill.setVendor(updatedBill.getVendor());
        if (updatedBill.getAmount() != null) bill.setAmount(updatedBill.getAmount());
        if (updatedBill.getCurrency() != null) bill.setCurrency(updatedBill.getCurrency());
        if (updatedBill.getDueDate() != null) bill.setDueDate(updatedBill.getDueDate());
        if (updatedBill.getIssueDate() != null) bill.setIssueDate(updatedBill.getIssueDate());
        if (updatedBill.getInvoiceNumber() != null) bill.setInvoiceNumber(updatedBill.getInvoiceNumber());
        if (updatedBill.getStatus() != null) bill.setStatus(updatedBill.getStatus());
        if (updatedBill.getCategory() != null) bill.setCategory(updatedBill.getCategory());
        if (updatedBill.getDescription() != null) bill.setDescription(updatedBill.getDescription());
        
        billRepository.save(bill);
    }

    @Override
    public void deleteBill(String billId, String userId) {
        Bill bill = getBillAndVerifyOwnership(billId, userId);
        billRepository.delete(bill);
    }

    private Bill getBillAndVerifyOwnership(String billId, String userId) {
        Bill bill = billRepository.findById(billId)
                .orElseThrow(() -> new ResourceNotFoundException("Bill not found"));
        
        if (!bill.getUser().getId().equals(userId)) {
            throw new UnauthorizedException("You don't have permission to modify this bill");
        }
        
        return bill;
    }

    private BillResponse mapToResponse(Bill bill) {
        BillResponse response = new BillResponse();
        response.setId(bill.getId());
        response.setEmailId(bill.getEmail() != null ? bill.getEmail().getId() : null);
        response.setVendor(bill.getVendor());
        response.setAmount(bill.getAmount());
        response.setCurrency(bill.getCurrency());
        response.setDueDate(bill.getDueDate());
        response.setIssueDate(bill.getIssueDate());
        response.setInvoiceNumber(bill.getInvoiceNumber());
        response.setStatus(bill.getStatus());
        response.setCategory(bill.getCategory());
        response.setDescription(bill.getDescription());
        response.setIsRecurring(bill.getIsRecurring());
        response.setRecurringPeriod(bill.getRecurringPeriod());
        response.setPaidAt(bill.getPaidAt());
        response.setCreatedAt(bill.getCreatedAt());
        response.setIsOverdue(bill.isOverdue());
        return response;
    }
}
