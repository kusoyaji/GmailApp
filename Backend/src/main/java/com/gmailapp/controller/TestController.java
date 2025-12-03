package com.gmailapp.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {

    @Value("${frontend.url}")
    private String frontendUrl;

    @GetMapping("/")
    public String root() {
        return "Backend is running. Frontend URL configured as: " + frontendUrl;
    }

    @GetMapping("/test-redirect")
    public String testRedirect() {
        return "Frontend URL: " + frontendUrl;
    }
}
