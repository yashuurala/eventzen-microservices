package com.eventzen.eventservice.repository;

import com.eventzen.eventservice.entity.Attendee;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AttendeeRepository extends JpaRepository<Attendee, Long> {

    List<Attendee> findByBookingId(Long bookingId);
}