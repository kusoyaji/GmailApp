package com.gmailapp.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserProfileResponse {
    private String id;
    private String email;
    private String firstName;
    private String lastName;
    private String profilePictureUrl;
    private String oauthProvider;
    private Boolean isEmailVerified;
    private Boolean isActive;
    private String subscriptionTier;
    private LocalDateTime createdAt;
    private LocalDateTime lastLogin;
    private UserSettingsResponse settings;
}
