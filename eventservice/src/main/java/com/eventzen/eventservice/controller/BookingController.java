package com.eventzen.eventservice.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.eventzen.eventservice.entity.Booking;
import com.eventzen.eventservice.entity.Attendee;
import com.eventzen.eventservice.service.BookingService;
import com.eventzen.eventservice.repository.AttendeeRepository;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    @Autowired
    private AttendeeRepository attendeeRepository;

    // CREATE BOOKING (PENDING)
    @PostMapping("/bookings")
    public Booking createBooking(@RequestBody Booking booking) {
        return bookingService.createBooking(booking);
    }

    // GET ALL BOOKINGS
    @GetMapping("/bookings")
    public List<Booking> getAllBookings() {
        return bookingService.getAllBookings();
    }

    // GET SINGLE BOOKING
    @GetMapping("/bookings/{id}")
    public Optional<Booking> getBooking(@PathVariable Long id) {
        return bookingService.getBooking(id);
    }

    // CANCEL BOOKING
    @PutMapping("/bookings/{id}/cancel")
    public Booking cancelBooking(@PathVariable Long id) {
        return bookingService.cancelBooking(id);
    }

    // NEW: APPROVE BOOKING (ADMIN)
    @PutMapping("/bookings/{id}/approve")
    public Booking approveBooking(@PathVariable Long id) {
        return bookingService.approveBooking(id);
    }

    // NEW: ADD ATTENDEE
    @PostMapping("/bookings/{bookingId}/attendees")
    public Attendee addAttendee(@PathVariable Long bookingId, @RequestBody Attendee attendee) {

        Booking booking = bookingService.getBooking(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        attendee.setBooking(booking);
        attendee.setStatus("PENDING");

        return attendeeRepository.save(attendee);
    }

    // NEW: GET ATTENDEES FOR A BOOKING
    @GetMapping("/bookings/{bookingId}/attendees")
    public List<Attendee> getAttendees(@PathVariable Long bookingId) {
        return attendeeRepository.findByBookingId(bookingId);
    }
}