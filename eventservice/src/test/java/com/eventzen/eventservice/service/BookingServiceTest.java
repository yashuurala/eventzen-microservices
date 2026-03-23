package com.eventzen.eventservice.service;

import com.eventzen.eventservice.entity.Booking;
import com.eventzen.eventservice.entity.Attendee;
import com.eventzen.eventservice.repository.BookingRepository;
import com.eventzen.eventservice.repository.EventRepository;
import com.eventzen.eventservice.repository.AttendeeRepository;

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
public class BookingServiceTest {

    @Mock
    private BookingRepository bookingRepository;

    @Mock
    private EventRepository eventRepository;

    @Mock
    private AttendeeRepository attendeeRepository;

    @InjectMocks
    private BookingService bookingService;

    @Test
    void testCreateBooking() {

        Booking booking = new Booking();
        booking.setEventId(1L);

        when(eventRepository.findById(1L)).thenReturn(Optional.of(new com.eventzen.eventservice.entity.Event()));
        when(bookingRepository.save(any(Booking.class))).thenReturn(booking);

        Booking result = bookingService.createBooking(booking);

        assertEquals("PENDING", result.getStatus());
    }

    @Test
    void testGetAllBookings() {

        when(bookingRepository.findAll()).thenReturn(List.of(new Booking()));

        List<Booking> result = bookingService.getAllBookings();

        assertEquals(1, result.size());
    }

    @Test
    void testCancelBooking() {

        Booking booking = new Booking();
        booking.setId(1L);

        Attendee attendee = new Attendee();

        when(bookingRepository.findById(1L)).thenReturn(Optional.of(booking));
        when(attendeeRepository.findByBookingId(1L)).thenReturn(List.of(attendee));
        when(bookingRepository.save(any())).thenReturn(booking);

        Booking result = bookingService.cancelBooking(1L);

        assertEquals("CANCELLED", result.getStatus());
    }

    @Test
    void testApproveBooking() {

        Booking booking = new Booking();
        booking.setId(1L);

        Attendee attendee = new Attendee();

        when(bookingRepository.findById(1L)).thenReturn(Optional.of(booking));
        when(attendeeRepository.findByBookingId(1L)).thenReturn(List.of(attendee));
        when(bookingRepository.save(any())).thenReturn(booking);

        Booking result = bookingService.approveBooking(1L);

        assertEquals("APPROVED", result.getStatus());
    }
}