package com.eventzen.userservice.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.eventzen.userservice.dto.LoginRequest;
import com.eventzen.userservice.dto.RegisterRequest;
import com.eventzen.userservice.dto.LoginResponse;
import com.eventzen.userservice.entity.User;
import com.eventzen.userservice.repository.UserRepository;
import com.eventzen.userservice.config.JwtUtil;

import org.springframework.security.crypto.password.PasswordEncoder;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    // REGISTER USER

    public User register(RegisterRequest request) {

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(request.getRole());

        return userRepository.save(user);
    }

    // LOGIN

    public LoginResponse login(LoginRequest request) {

        Optional<User> user = userRepository.findByEmail(request.getEmail());

        if (user.isPresent()) {

            if (passwordEncoder.matches(request.getPassword(), user.get().getPassword())) {

                User u = user.get();

                String token = jwtUtil.generateToken(u.getId(), u.getRole());

                return new LoginResponse(token, u.getId(), u.getRole());
            }
        }

        throw new RuntimeException("Invalid Credentials");
    }

    // GET USER

    public Optional<User> getUser(Long id) {
        return userRepository.findById(id);
    }

    // GET ALL USERS

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // ADMIN UPDATE USER

    public User updateUser(Long id, User updatedUser) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setName(updatedUser.getName());
        user.setEmail(updatedUser.getEmail());
        user.setRole(updatedUser.getRole());

        return userRepository.save(user);
    }

    // USER PROFILE UPDATE

    public User updateProfile(Long id, RegisterRequest request) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setName(request.getName());
        user.setEmail(request.getEmail());

        if (request.getPassword() != null && !request.getPassword().isEmpty()) {
            user.setPassword(passwordEncoder.encode(request.getPassword()));
        }

        return userRepository.save(user);
    }

    // DELETE USER

    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
}