package com.gmailapp.controller;

import com.gmailapp.dto.response.CalendarEventResponse;
import com.gmailapp.entities.CalendarEvent;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import com.gmailapp.services.CalendarEventService;
import com.gmailapp.services.UserService;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/calendar-events")
public class CalendarEventController {

    private final CalendarEventService calendarEventService;
    private final UserService userService;

    public CalendarEventController(CalendarEventService calendarEventService, UserService userService) {
        this.calendarEventService = calendarEventService;
        this.userService = userService;
    }

    @GetMapping
    public ResponseEntity<Page<CalendarEventResponse>> getCalendarEvents(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        Page<CalendarEventResponse> events = calendarEventService.getUserCalendarEvents(
                userId, PageRequest.of(page, size, Sort.by("startTime").ascending()));
        
        return ResponseEntity.ok(events);
    }

    @GetMapping("/upcoming")
    public ResponseEntity<List<CalendarEventResponse>> getUpcomingEvents(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam(defaultValue = "7") int days) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        List<CalendarEventResponse> events = calendarEventService.getUpcomingEvents(userId, days);
        return ResponseEntity.ok(events);
    }

    @GetMapping("/date/{date}")
    public ResponseEntity<List<CalendarEventResponse>> getEventsByDate(
            @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        List<CalendarEventResponse> events = calendarEventService.getEventsByDate(userId, date);
        return ResponseEntity.ok(events);
    }

    @GetMapping("/{id}")
    public ResponseEntity<CalendarEventResponse> getCalendarEvent(
            @PathVariable String id,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        CalendarEventResponse event = calendarEventService.getCalendarEventById(id, userId);
        return ResponseEntity.ok(event);
    }

    @PostMapping
    public ResponseEntity<CalendarEvent> createCalendarEvent(
            @RequestBody CalendarEvent event,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        event.setUser(userService.getUserById(userId));
        CalendarEvent createdEvent = calendarEventService.createCalendarEvent(event);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdEvent);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Void> updateCalendarEvent(
            @PathVariable String id,
            @RequestBody CalendarEvent event,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        calendarEventService.updateEvent(id, userId, event);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/cancel")
    public ResponseEntity<Void> cancelEvent(
            @PathVariable String id,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        calendarEventService.cancelEvent(id, userId);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEvent(
            @PathVariable String id,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        calendarEventService.deleteEvent(id, userId);
        return ResponseEntity.noContent().build();
    }
}
