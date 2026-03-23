package com.eventzen.eventservice.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.eventzen.eventservice.entity.Event;

public interface EventRepository extends JpaRepository<Event, Long> {

}