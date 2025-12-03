package com.gmailapp.controller;

import com.gmailapp.dto.request.UserSettingsUpdateRequest;
import com.gmailapp.dto.response.UserProfileResponse;
import com.gmailapp.dto.response.UserSettingsResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import com.gmailapp.services.UserService;

@RestController
@RequestMapping("/api/user")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/profile")
    public ResponseEntity<UserProfileResponse> getUserProfile(
            @AuthenticationPrincipal UserDetails userDetails) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        UserProfileResponse profile = userService.getUserProfile(userId);
        return ResponseEntity.ok(profile);
    }

    @PutMapping("/settings")
    public ResponseEntity<UserSettingsResponse> updateUserSettings(
            @RequestBody UserSettingsUpdateRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        String userId = userService.getUserByEmail(userDetails.getUsername()).getId();
        UserSettingsResponse settings = userService.updateUserSettings(userId, request);
        return ResponseEntity.ok(settings);
    }
}
