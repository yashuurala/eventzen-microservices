package com.eventzen.eventservice.service;

import com.eventzen.eventservice.entity.Event;
import com.eventzen.eventservice.repository.EventRepository;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class EventServiceTest {

    @Mock
    private EventRepository eventRepository;

    @InjectMocks
    private EventService eventService;

    @Test
    void testCreateEvent() {
        Event event = new Event();
        event.setTitle("Wedding");

        when(eventRepository.save(event)).thenReturn(event);

        Event result = eventService.createEvent(event);

        assertEquals("Wedding", result.getTitle());
    }

    @Test
    void testGetAllEvents() {
        Event event = new Event();
        event.setTitle("Birthday");

        when(eventRepository.findAll()).thenReturn(List.of(event));

        List<Event> result = eventService.getAllEvents();

        assertEquals(1, result.size());
    }

    @Test
    void testGetEvent() {
        Event event = new Event();
        event.setId(1L);

        when(eventRepository.findById(1L)).thenReturn(Optional.of(event));

        Optional<Event> result = eventService.getEvent(1L);

        assertTrue(result.isPresent());
    }

    @Test
    void testUpdateEvent() {
        Event existing = new Event();
        existing.setId(1L);
        existing.setTitle("Old");

        Event updated = new Event();
        updated.setTitle("New");

        when(eventRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(eventRepository.save(any(Event.class))).thenReturn(existing);

        Event result = eventService.updateEvent(1L, updated);

        assertEquals("New", result.getTitle());
    }

    @Test
    void testDeleteEvent() {
        doNothing().when(eventRepository).deleteById(1L);

        eventService.deleteEvent(1L);

        verify(eventRepository, times(1)).deleteById(1L);
    }
}