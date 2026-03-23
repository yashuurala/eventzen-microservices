package com.eventzen.userservice.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.eventzen.userservice.dto.LoginRequest;
import com.eventzen.userservice.dto.LoginResponse;
import com.eventzen.userservice.dto.RegisterRequest;
import com.eventzen.userservice.entity.User;
import com.eventzen.userservice.service.UserService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    @Autowired
    private UserService userService;

    // REGISTER

    @PostMapping("/auth/register")
    public User register(@Valid @RequestBody RegisterRequest request) {
        return userService.register(request);
    }

    // LOGIN

    @PostMapping("/auth/login")
    public LoginResponse login(@RequestBody LoginRequest request) {
        return userService.login(request);
    }

    // GET USER BY ID

    @GetMapping("/users/{id}")
    public Optional<User> getUser(@PathVariable Long id) {
        return userService.getUser(id);
    }

    // GET ALL USERS

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    // ADMIN UPDATE USER

    @PutMapping("/users/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody User user) {
        return userService.updateUser(id, user);
    }

    // USER PROFILE UPDATE

    @PutMapping("/users/profile/{id}")
    public User updateProfile(@PathVariable Long id,
            @RequestBody RegisterRequest request) {

        return userService.updateProfile(id, request);
    }

    // DELETE USER

    @DeleteMapping("/users/{id}")
    public String deleteUser(@PathVariable Long id) {

        userService.deleteUser(id);

        return "User Deleted Successfully";
    }
}