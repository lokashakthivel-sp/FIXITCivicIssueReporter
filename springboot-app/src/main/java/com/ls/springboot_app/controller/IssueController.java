package com.ls.springboot_app.controller;

import com.ls.springboot_app.entity.Issue;
import com.ls.springboot_app.entity.Role;
import com.ls.springboot_app.entity.Status;
import com.ls.springboot_app.entity.User;
import com.ls.springboot_app.service.IssueService;
import com.ls.springboot_app.service.SessionService;
import com.ls.springboot_app.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin(origins="http://localhost:5173")
@RequestMapping("/issues")
@RequiredArgsConstructor
public class IssueController {

    private final IssueService service;
    private final UserService userService;
    private final SessionService sessionService;

    @PostMapping
    public Issue createIssue(@RequestBody Map<String, Object> payload) {
        User user = sessionService.getLoggedInUser();
        if (user == null)
            throw new RuntimeException("Login required");

        String title = (String) payload.get("title");
        String description = (String) payload.get("description");
        String location = (String) payload.get("location");

        Issue issue = new Issue();
        issue.setTitle(title);
        issue.setDescription(description);
        issue.setLocation(location);
        issue.setUser(user);

        return service.create(issue);
    }

    @GetMapping
    public List<Issue> getIssues() {
        return service.getAll();
    }

    @GetMapping("/user")
    public List<Issue> getUserIssues() {
        User user = sessionService.getLoggedInUser();
        if (user == null)
            throw new RuntimeException("Login required");
        Long userId = user.getId();
        return service.getByUser(userId);
    }

    @PostMapping("/{id}/status")
    public Issue changeStatus(@PathVariable Long id, @RequestParam Status status) {
        User user = sessionService.getLoggedInUser();
        if (user == null)
            throw new RuntimeException("Login required");
        if (user.getRole() != Role.ADMIN)
            throw new RuntimeException("Admin access required");
        return service.updateStatus(id, status);
    }
}
