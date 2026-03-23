package com.eventzen.eventservice.service;

import java.util.List;
import java.util.Optional;
import java.time.LocalDate;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.eventzen.eventservice.entity.Booking;
import com.eventzen.eventservice.entity.Attendee;
import com.eventzen.eventservice.repository.BookingRepository;
import com.eventzen.eventservice.repository.EventRepository;
import com.eventzen.eventservice.repository.AttendeeRepository;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private AttendeeRepository attendeeRepository;

    // CREATE BOOKING (NOW PENDING)
    public Booking createBooking(Booking booking) {

        eventRepository.findById(booking.getEventId())
                .orElseThrow(() -> new RuntimeException("Event not found"));

        booking.setStatus("PENDING");
        booking.setBookingDate(LocalDate.now());

        return bookingRepository.save(booking);
    }

    // GET ALL BOOKINGS
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    // GET SINGLE BOOKING
    public Optional<Booking> getBooking(Long id) {
        return bookingRepository.findById(id);
    }

    // CANCEL BOOKING
    public Booking cancelBooking(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        booking.setStatus("CANCELLED");
        Booking updatedBooking = bookingRepository.save(booking);

        List<Attendee> attendees = attendeeRepository.findByBookingId(id);

        for (Attendee attendee : attendees) {
            attendee.setStatus("CANCELLED");
        }

        attendeeRepository.saveAll(attendees);

        return updatedBooking;
    }

    // APPROVE BOOKING (CORE LOGIC)
    public Booking approveBooking(Long bookingId) {

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        List<Attendee> attendees = attendeeRepository.findByBookingId(bookingId);

        if (attendees.isEmpty()) {
            throw new RuntimeException("No attendees added");
        }
        // Approve all attendees
        for (Attendee attendee : attendees) {
            attendee.setStatus("APPROVED");
        }
        attendeeRepository.saveAll(attendees);

        // Update booking status
        booking.setStatus("APPROVED");

        return bookingRepository.save(booking);
    }
}