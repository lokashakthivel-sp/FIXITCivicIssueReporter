package com.ls.springboot_app.service;

import com.ls.springboot_app.entity.User;
import com.ls.springboot_app.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository repo;

    // Register a new user
    public User register(User user) {
        return repo.save(user);
    }

    // Find user by username (for login)
    public Optional<User> findByUsername(String username) {
        return repo.findByUsername(username);
    }
}
