package com.gmailapp.controller;

import com.gmailapp.dto.response.BillResponse;
import com.gmailapp.entities.Bill;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import com.gmailapp.services.BillService;
import com.gmailapp.services.UserService;

import java.util.List;

@RestController
@RequestMapping("/api/bills")
public class BillController {

    private final BillService billService;
    private final UserService userService;

    public BillController(BillService billService, UserService userService) {
        this.billService = billService;
        this.userService = userService;
    }

    @GetMapping
    public ResponseEntity<Page<BillResponse>> getBills(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String status) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        Page<BillResponse> bills;
        
        if (status != null) {
            bills = billService.getBillsByStatus(userId, status, PageRequest.of(page, size, Sort.by("dueDate").ascending()));
        } else {
            bills = billService.getUserBills(userId, PageRequest.of(page, size, Sort.by("createdAt").descending()));
        }
        
        return ResponseEntity.ok(bills);
    }

    @GetMapping("/upcoming")
    public ResponseEntity<List<BillResponse>> getUpcomingBills(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam(defaultValue = "30") int days) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        List<BillResponse> bills = billService.getUpcomingBills(userId, days);
        return ResponseEntity.ok(bills);
    }

    @GetMapping("/{id}")
    public ResponseEntity<BillResponse> getBill(
            @PathVariable String id,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        BillResponse bill = billService.getBillById(id, userId);
        return ResponseEntity.ok(bill);
    }

    @PostMapping
    public ResponseEntity<Bill> createBill(
            @RequestBody Bill bill,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        bill.setUser(userService.getUserById(userId));
        Bill createdBill = billService.createBill(bill);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdBill);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Void> updateBill(
            @PathVariable String id,
            @RequestBody Bill bill,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        billService.updateBill(id, userId, bill);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/paid")
    public ResponseEntity<Void> markBillAsPaid(
            @PathVariable String id,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        billService.markAsPaid(id, userId);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBill(
            @PathVariable String id,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        billService.deleteBill(id, userId);
        return ResponseEntity.noContent().build();
    }
}
