package com.gmailapp.services;

import com.gmailapp.dto.request.UserRegistrationRequest;
import com.gmailapp.dto.request.UserSettingsUpdateRequest;
import com.gmailapp.dto.response.UserProfileResponse;
import com.gmailapp.dto.response.UserSettingsResponse;
import com.gmailapp.entities.User;

public interface UserService {

    User registerUser(UserRegistrationRequest request);

    UserProfileResponse getUserProfile(String userId);

    User getUserById(String userId);

    User getUserByEmail(String email);

    UserSettingsResponse updateUserSettings(String userId, UserSettingsUpdateRequest request);

    void updateLastLogin(String userId);

    void updateGoogleTokens(String userId, String accessToken, String refreshToken, Long expiresIn);

    boolean isTokenExpired(String userId);
}
