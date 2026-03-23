package com.eventzen.eventservice.service;

import com.eventzen.eventservice.entity.EventRequest;
import com.eventzen.eventservice.repository.EventRequestRepository;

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
public class EventRequestServiceTest {

    @Mock
    private EventRequestRepository repository;

    @InjectMocks
    private EventRequestService service;

    // CREATE REQUEST
    @Test
    void testCreateRequest() {

        EventRequest req = new EventRequest();
        req.setTitle("Conference");

        when(repository.save(req)).thenReturn(req);

        EventRequest result = service.createRequest(req);

        assertEquals("PENDING", result.getStatus());
    }

    // GET ALL
    @Test
    void testGetAllRequests() {

        when(repository.findAll()).thenReturn(List.of(new EventRequest()));

        List<EventRequest> result = service.getAllRequests();

        assertEquals(1, result.size());
    }

    // GET USER REQUESTS
    @Test
    void testGetUserRequests() {

        EventRequest req = new EventRequest();
        req.setRequestedBy(1L);

        when(repository.findByRequestedBy(1L)).thenReturn(List.of(req));

        List<EventRequest> result = service.getUserRequests(1L);

        assertEquals(1, result.size());
    }

    // APPROVE REQUEST
    @Test
    void testApproveRequest() {

        EventRequest req = new EventRequest();
        req.setId(1L);

        when(repository.findById(1L)).thenReturn(Optional.of(req));
        when(repository.save(any(EventRequest.class))).thenReturn(req);

        EventRequest result = service.approveRequest(1L);

        assertEquals("APPROVED", result.getStatus());
    }

    // REJECT REQUEST
    @Test
    void testRejectRequest() {

        EventRequest req = new EventRequest();
        req.setId(1L);

        when(repository.findById(1L)).thenReturn(Optional.of(req));
        when(repository.save(any(EventRequest.class))).thenReturn(req);

        EventRequest result = service.rejectRequest(1L);

        assertEquals("REJECTED", result.getStatus());
    }
}