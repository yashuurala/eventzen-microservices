package com.eventzen.eventservice.controller;

import com.eventzen.eventservice.entity.Booking;
import com.eventzen.eventservice.service.BookingService;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.util.List;
import java.util.Optional;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@ExtendWith(MockitoExtension.class)
public class BookingControllerTest {

    private MockMvc mockMvc;

    @Mock
    private BookingService bookingService;

    @InjectMocks
    private BookingController bookingController;

    @BeforeEach
    void setup() {
        mockMvc = MockMvcBuilders.standaloneSetup(bookingController).build();
    }

    @Test
    void testGetAllBookings() throws Exception {

        when(bookingService.getAllBookings()).thenReturn(List.of(new Booking()));

        mockMvc.perform(get("/api/bookings"))
                .andExpect(status().isOk());
    }

    @Test
    void testGetBookingById() throws Exception {

        Booking booking = new Booking();
        booking.setId(1L);

        when(bookingService.getBooking(1L)).thenReturn(Optional.of(booking));

        mockMvc.perform(get("/api/bookings/1"))
                .andExpect(status().isOk());
    }

    @Test
    void testCancelBooking() throws Exception {

        Booking booking = new Booking();
        booking.setStatus("CANCELLED");

        when(bookingService.cancelBooking(1L)).thenReturn(booking);

        mockMvc.perform(put("/api/bookings/1/cancel"))
                .andExpect(status().isOk());
    }

    @Test
    void testApproveBooking() throws Exception {

        Booking booking = new Booking();
        booking.setStatus("APPROVED");

        when(bookingService.approveBooking(1L)).thenReturn(booking);

        mockMvc.perform(put("/api/bookings/1/approve"))
                .andExpect(status().isOk());
    }
}