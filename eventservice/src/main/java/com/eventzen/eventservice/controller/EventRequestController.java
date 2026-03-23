package com.eventzen.eventservice.controller;

import com.eventzen.eventservice.entity.EventRequest;
import com.eventzen.eventservice.service.EventRequestService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/event-requests")
@CrossOrigin(origins = "http://localhost:3000")
public class EventRequestController {

    private final EventRequestService service;

    public EventRequestController(EventRequestService service) {
        this.service = service;
    }

    @PostMapping
    public EventRequest create(@RequestBody EventRequest request) {
        return service.createRequest(request);
    }

    @GetMapping
    public List<EventRequest> getAll() {
        return service.getAllRequests();
    }

    @GetMapping("/user/{id}")
    public List<EventRequest> getUserRequests(@PathVariable Long id) {
        return service.getUserRequests(id);
    }

    @PutMapping("/{id}/approve")
    public EventRequest approve(@PathVariable Long id) {
        return service.approveRequest(id);
    }

    @PutMapping("/{id}/reject")
    public EventRequest reject(@PathVariable Long id) {
        return service.rejectRequest(id);
    }

}