package com.eventzen.eventservice.repository;

import com.eventzen.eventservice.entity.EventRequest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EventRequestRepository extends JpaRepository<EventRequest, Long> {

    List<EventRequest> findByRequestedBy(Long userId);

}