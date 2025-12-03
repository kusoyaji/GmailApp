package com.gmailapp.services.impl;

import com.gmailapp.dto.response.CalendarEventResponse;
import com.gmailapp.entities.CalendarEvent;
import com.gmailapp.exception.ResourceNotFoundException;
import com.gmailapp.exception.UnauthorizedException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.gmailapp.repository.CalendarEventRepository;
import com.gmailapp.services.CalendarEventService;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class CalendarEventServiceImpl implements CalendarEventService {

    private final CalendarEventRepository calendarEventRepository;

    public CalendarEventServiceImpl(CalendarEventRepository calendarEventRepository) {
        this.calendarEventRepository = calendarEventRepository;
    }

    @Override
    public CalendarEvent createCalendarEvent(CalendarEvent event) {
        return calendarEventRepository.save(event);
    }

    @Override
    @Transactional(readOnly = true)
    public CalendarEventResponse getCalendarEventById(String eventId, String userId) {
        CalendarEvent event = calendarEventRepository.findById(eventId)
                .orElseThrow(() -> new ResourceNotFoundException("Calendar event not found"));
        
        if (!event.getUser().getId().equals(userId)) {
            throw new UnauthorizedException("You don't have permission to access this event");
        }
        
        return mapToResponse(event);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<CalendarEventResponse> getUserCalendarEvents(String userId, Pageable pageable) {
        return calendarEventRepository.findByUserId(userId, pageable).map(this::mapToResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public List<CalendarEventResponse> getUpcomingEvents(String userId, int daysAhead) {
        List<CalendarEvent> events = calendarEventRepository.findUpcomingEvents(
                userId, LocalDateTime.now(), PageRequest.of(0, 50));
        return events.stream()
                .filter(event -> event.getStartTime().isBefore(LocalDateTime.now().plusDays(daysAhead)))
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<CalendarEventResponse> getEventsByDate(String userId, LocalDate date) {
        LocalDateTime startOfDay = date.atStartOfDay();
        LocalDateTime endOfDay = startOfDay.plusDays(1);
        
        List<CalendarEvent> events = calendarEventRepository.findEventsByDateRange(userId, startOfDay, endOfDay);
        return events.stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    @Override
    public void cancelEvent(String eventId, String userId) {
        CalendarEvent event = getEventAndVerifyOwnership(eventId, userId);
        event.cancel();
        calendarEventRepository.save(event);
    }

    @Override
    public void updateEvent(String eventId, String userId, CalendarEvent updatedEvent) {
        CalendarEvent event = getEventAndVerifyOwnership(eventId, userId);
        
        if (updatedEvent.getTitle() != null) event.setTitle(updatedEvent.getTitle());
        if (updatedEvent.getDescription() != null) event.setDescription(updatedEvent.getDescription());
        if (updatedEvent.getStartTime() != null) event.setStartTime(updatedEvent.getStartTime());
        if (updatedEvent.getEndTime() != null) event.setEndTime(updatedEvent.getEndTime());
        if (updatedEvent.getLocation() != null) event.setLocation(updatedEvent.getLocation());
        if (updatedEvent.getLocationType() != null) event.setLocationType(updatedEvent.getLocationType());
        if (updatedEvent.getMeetingLink() != null) event.setMeetingLink(updatedEvent.getMeetingLink());
        if (updatedEvent.getStatus() != null) event.setStatus(updatedEvent.getStatus());
        
        calendarEventRepository.save(event);
    }

    @Override
    public void deleteEvent(String eventId, String userId) {
        CalendarEvent event = getEventAndVerifyOwnership(eventId, userId);
        calendarEventRepository.delete(event);
    }

    private CalendarEvent getEventAndVerifyOwnership(String eventId, String userId) {
        CalendarEvent event = calendarEventRepository.findById(eventId)
                .orElseThrow(() -> new ResourceNotFoundException("Calendar event not found"));
        
        if (!event.getUser().getId().equals(userId)) {
            throw new UnauthorizedException("You don't have permission to modify this event");
        }
        
        return event;
    }

    private CalendarEventResponse mapToResponse(CalendarEvent event) {
        CalendarEventResponse response = new CalendarEventResponse();
        response.setId(event.getId());
        response.setEmailId(event.getEmail() != null ? event.getEmail().getId() : null);
        response.setTitle(event.getTitle());
        response.setDescription(event.getDescription());
        response.setStartTime(event.getStartTime());
        response.setEndTime(event.getEndTime());
        response.setLocation(event.getLocation());
        response.setLocationType(event.getLocationType());
        response.setAttendees(event.getAttendees());
        response.setOrganizer(event.getOrganizer());
        response.setIsAllDay(event.getIsAllDay());
        response.setReminderMinutes(event.getReminderMinutes());
        response.setMeetingLink(event.getMeetingLink());
        response.setStatus(event.getStatus());
        response.setCreatedAt(event.getCreatedAt());
        response.setIsUpcoming(event.isUpcoming());
        response.setIsPast(event.isPast());
        return response;
    }
}
