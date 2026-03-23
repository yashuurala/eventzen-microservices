package com.eventzen.eventservice.controller;

import com.eventzen.eventservice.entity.EventRequest;
import com.eventzen.eventservice.service.EventRequestService;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import static org.mockito.ArgumentMatchers.any;

import java.util.List;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@ExtendWith(MockitoExtension.class)
public class EventRequestControllerTest {

    private MockMvc mockMvc;

    @Mock
    private EventRequestService service;

    @InjectMocks
    private EventRequestController controller;

    private ObjectMapper objectMapper = new ObjectMapper(); // Converts Java object → JSON

    @BeforeEach
    void setup() {
        mockMvc = MockMvcBuilders.standaloneSetup(controller).build();
    }

    // CREATE REQUEST
    @Test
    void testCreateRequest() throws Exception {

        EventRequest req = new EventRequest();
        req.setTitle("Conference");

        when(service.createRequest(any(EventRequest.class))).thenReturn(req);

        mockMvc.perform(post("/api/event-requests")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("Conference"));
    }

    // GET ALL REQUESTS
    @Test
    void testGetAllRequests() throws Exception {

        when(service.getAllRequests()).thenReturn(List.of(new EventRequest()));

        mockMvc.perform(get("/api/event-requests"))
                .andExpect(status().isOk());
    }

    // GET USER REQUESTS
    @Test
    void testGetUserRequests() throws Exception {

        when(service.getUserRequests(1L)).thenReturn(List.of(new EventRequest()));

        mockMvc.perform(get("/api/event-requests/user/1"))
                .andExpect(status().isOk());
    }

    // APPROVE
    @Test
    void testApproveRequest() throws Exception {

        EventRequest req = new EventRequest();
        req.setStatus("APPROVED");

        when(service.approveRequest(1L)).thenReturn(req);

        mockMvc.perform(put("/api/event-requests/1/approve"))
                .andExpect(status().isOk());
    }

    // REJECT
    @Test
    void testRejectRequest() throws Exception {

        EventRequest req = new EventRequest();
        req.setStatus("REJECTED");

        when(service.rejectRequest(1L)).thenReturn(req);

        mockMvc.perform(put("/api/event-requests/1/reject"))
                .andExpect(status().isOk());
    }
}