package com.example.jfs_backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;

@CrossOrigin("*")
@RestController
public class TestController {

    @GetMapping("/api/test")
    public String test() {
        return "Backend is connected successfully!";
    }
}
