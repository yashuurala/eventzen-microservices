package com.eventzen.eventservice.service;

import com.eventzen.eventservice.entity.EventRequest;
import com.eventzen.eventservice.repository.EventRequestRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EventRequestService {

    private final EventRequestRepository repository;

    public EventRequestService(EventRequestRepository repository) {
        this.repository = repository;
    }

    public EventRequest createRequest(EventRequest request) {

        request.setStatus("PENDING");

        return repository.save(request);
    }

    public List<EventRequest> getAllRequests() {
        return repository.findAll();
    }

    public List<EventRequest> getUserRequests(Long userId) {
        return repository.findByRequestedBy(userId);
    }

    public EventRequest approveRequest(Long id) {

        EventRequest req = repository.findById(id).orElseThrow();

        req.setStatus("APPROVED");

        return repository.save(req);
    }

    public EventRequest rejectRequest(Long id) {

        EventRequest req = repository.findById(id).orElseThrow();

        req.setStatus("REJECTED");

        return repository.save(req);
    }

}