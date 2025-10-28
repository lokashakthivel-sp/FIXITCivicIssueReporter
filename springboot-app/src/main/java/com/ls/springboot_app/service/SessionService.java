package com.ls.springboot_app.service;

import com.ls.springboot_app.entity.User;
import lombok.Data;
import org.springframework.stereotype.Service;

@Service
@Data
public class SessionService {
    private User loggedInUser;
}
