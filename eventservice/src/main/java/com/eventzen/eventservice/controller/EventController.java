package com.eventzen.eventservice.controller;

import java.io.File;
import java.io.IOException;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.eventzen.eventservice.entity.Event;
import com.eventzen.eventservice.service.EventService;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class EventController {

    @Autowired
    private EventService eventService;

    // CREATE EVENT

    @PostMapping(value = "/events", consumes = "multipart/form-data")
    public Event createEvent(
            @RequestParam String title,
            @RequestParam String description,
            @RequestParam Long venueId,
            @RequestParam List<Long> vendorIds,
            @RequestParam String date,
            @RequestParam Double budget,
            @RequestParam Integer capacity,
            @RequestParam(required = false) MultipartFile image) throws IOException {

        Event event = new Event();

        event.setTitle(title);
        event.setDescription(description);
        event.setVenueId(venueId);
        event.setVendorIds(vendorIds);
        event.setDate(LocalDate.parse(date));
        event.setBudget(budget);
        event.setCapacity(capacity);

        if (image != null && !image.isEmpty()) {

            String uploadDir = System.getProperty("user.dir") + "/uploads/";

            File dir = new File(uploadDir);
            if (!dir.exists()) {
                dir.mkdirs();
            }

            String fileName = UUID.randomUUID() + "_" + image.getOriginalFilename();

            File file = new File(uploadDir + fileName);

            image.transferTo(file);

            event.setImageUrl("/uploads/" + fileName);
        }

        return eventService.createEvent(event);
    }

    // GET ALL EVENTS

    @GetMapping("/events")
    public List<Event> getAllEvents() {
        return eventService.getAllEvents();
    }

    // GET EVENT BY ID

    @GetMapping("/events/{id}")
    public Optional<Event> getEvent(@PathVariable Long id) {
        return eventService.getEvent(id);
    }

    // UPDATE EVENT

    @PutMapping(value = "/events/{id}", consumes = "multipart/form-data")
    public Event updateEvent(
            @PathVariable Long id,
            @RequestParam String title,
            @RequestParam String description,
            @RequestParam Long venueId,
            @RequestParam List<Long> vendorIds,
            @RequestParam String date,
            @RequestParam Double budget,
            @RequestParam Integer capacity,
            @RequestParam(required = false) MultipartFile image) throws IOException {

        Event event = eventService.getEvent(id).orElseThrow();

        event.setTitle(title);
        event.setDescription(description);
        event.setVenueId(venueId);
        event.setVendorIds(vendorIds);
        event.setDate(LocalDate.parse(date));
        event.setBudget(budget);
        event.setCapacity(capacity);

        if (image != null && !image.isEmpty()) {

            String uploadDir = System.getProperty("user.dir") + "/uploads/";

            File dir = new File(uploadDir);
            if (!dir.exists()) {
                dir.mkdirs();
            }

            String fileName = UUID.randomUUID() + "_" + image.getOriginalFilename();

            File file = new File(uploadDir + fileName);

            image.transferTo(file);

            event.setImageUrl("/uploads/" + fileName);
        }

        return eventService.createEvent(event);
    }

    // DELETE EVENT

    @DeleteMapping("/events/{id}")
    public String deleteEvent(@PathVariable Long id) {
        eventService.deleteEvent(id);
        return "Event Deleted";
    }
}