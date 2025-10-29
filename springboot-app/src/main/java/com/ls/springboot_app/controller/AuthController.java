package com.ls.springboot_app.controller;

import com.ls.springboot_app.entity.User;
import com.ls.springboot_app.service.SessionService;
import com.ls.springboot_app.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins="http://localhost:5173")
@RequiredArgsConstructor
public class AuthController {
    private final UserService service;
    private final SessionService sessionService;

    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return service.register(user);
    }

    @PostMapping("/login")
    public String login(@RequestBody User user) {
        return service.findByUsername(user.getUsername())
                .filter(u -> u.getPassword().equals(user.getPassword()))
                .map(u -> {
                    System.out.println("u"+u);
                    sessionService.setLoggedInUser(u);
                    return u.getRole() + " login successful";
                })
                .orElse("Invalid credentials");
    }

    @PostMapping("/logout")
    public String logout() {
        sessionService.setLoggedInUser(null);
        return "Logged out";
    }
}
