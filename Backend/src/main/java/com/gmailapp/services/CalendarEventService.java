package com.gmailapp.services;

import com.gmailapp.dto.response.CalendarEventResponse;
import com.gmailapp.entities.CalendarEvent;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.time.LocalDate;
import java.util.List;

public interface CalendarEventService {

    CalendarEvent createCalendarEvent(CalendarEvent event);

    CalendarEventResponse getCalendarEventById(String eventId, String userId);

    Page<CalendarEventResponse> getUserCalendarEvents(String userId, Pageable pageable);

    List<CalendarEventResponse> getUpcomingEvents(String userId, int daysAhead);

    List<CalendarEventResponse> getEventsByDate(String userId, LocalDate date);

    void cancelEvent(String eventId, String userId);

    void updateEvent(String eventId, String userId, CalendarEvent updatedEvent);

    void deleteEvent(String eventId, String userId);
}
