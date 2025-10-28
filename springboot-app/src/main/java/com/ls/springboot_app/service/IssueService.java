package com.ls.springboot_app.service;

import com.ls.springboot_app.entity.*;
import com.ls.springboot_app.repository.IssueRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class IssueService {
    private final IssueRepository repo;

    public Issue create(Issue issue) {
        return repo.save(issue);
    }

    public List<Issue> getAll() {
        return repo.findAll();
    }

    public List<Issue> getByUser(Long userId){
        return repo.findByUserId(userId);
    }

    public Issue updateStatus(Long id, Status status) {
        Issue issue = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Issue Not Found"));
        issue.setStatus(status);
        return repo.save(issue);
    }
}

