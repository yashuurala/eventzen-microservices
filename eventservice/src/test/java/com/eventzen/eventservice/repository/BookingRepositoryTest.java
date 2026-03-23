package com.eventzen.eventservice.repository;

import com.eventzen.eventservice.entity.Booking;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
public class BookingRepositoryTest {

    @Autowired
    private BookingRepository bookingRepository;

    @Test
    void testCountConfirmedBookings() {

        Booking b1 = new Booking();
        b1.setEventId(1L);
        b1.setStatus("CONFIRMED");
        b1.setBookingDate(LocalDate.now());

        Booking b2 = new Booking();
        b2.setEventId(1L);
        b2.setStatus("CONFIRMED");
        b2.setBookingDate(LocalDate.now());

        Booking b3 = new Booking();
        b3.setEventId(1L);
        b3.setStatus("PENDING");

        bookingRepository.save(b1);
        bookingRepository.save(b2);
        bookingRepository.save(b3);

        long count = bookingRepository.countConfirmedBookings(1L);

        assertEquals(2, count);
    }
}