package com.eventzen.eventservice.repository;

import com.eventzen.eventservice.entity.EventRequest;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.time.LocalDate;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
public class EventRequestRepositoryTest {

    @Autowired
    private EventRequestRepository repository;

    @Test
    void testFindByRequestedBy() {

        EventRequest req1 = new EventRequest(null, "Event1", "Desc", 1L, 100L, LocalDate.now(), "PENDING");
        EventRequest req2 = new EventRequest(null, "Event2", "Desc", 1L, 100L, LocalDate.now(), "PENDING");

        repository.save(req1);
        repository.save(req2);

        List<EventRequest> result = repository.findByRequestedBy(100L);

        assertEquals(2, result.size());
    }
}