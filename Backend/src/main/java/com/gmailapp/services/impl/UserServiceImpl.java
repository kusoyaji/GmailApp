package com.gmailapp.services.impl;

import com.gmailapp.dto.request.UserRegistrationRequest;
import com.gmailapp.dto.request.UserSettingsUpdateRequest;
import com.gmailapp.dto.response.UserProfileResponse;
import com.gmailapp.dto.response.UserSettingsResponse;
import com.gmailapp.entities.User;
import com.gmailapp.entities.UserSettings;
import com.gmailapp.exception.ResourceNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.gmailapp.repository.SubscriptionRepository;
import com.gmailapp.repository.UserRepository;
import com.gmailapp.repository.UserSettingsRepository;
import com.gmailapp.services.UserService;

import java.time.LocalDateTime;

@Service
@Transactional
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final UserSettingsRepository userSettingsRepository;
    private final SubscriptionRepository subscriptionRepository;
    private final PasswordEncoder passwordEncoder;

    public UserServiceImpl(UserRepository userRepository,
                          UserSettingsRepository userSettingsRepository,
                          SubscriptionRepository subscriptionRepository,
                          PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.userSettingsRepository = userSettingsRepository;
        this.subscriptionRepository = subscriptionRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public User registerUser(UserRegistrationRequest request) {
        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setOauthProvider("local");
        user.setIsEmailVerified(false);
        user.setIsActive(true);

        // Assign default subscription (Entry tier)
        subscriptionRepository.findByTier("ENTRY").ifPresent(user::setSubscription);

        User savedUser = userRepository.save(user);

        // Create default settings
        UserSettings settings = new UserSettings();
        settings.setUser(savedUser);
        settings.setTimezone(request.getTimezone() != null ? request.getTimezone() : "UTC");
        userSettingsRepository.save(settings);

        return savedUser;
    }

    @Override
    @Transactional(readOnly = true)
    public UserProfileResponse getUserProfile(String userId) {
        User user = getUserById(userId);
        
        UserProfileResponse response = new UserProfileResponse();
        response.setId(user.getId());
        response.setEmail(user.getEmail());
        response.setFirstName(user.getFirstName());
        response.setLastName(user.getLastName());
        response.setProfilePictureUrl(user.getProfilePictureUrl());
        response.setOauthProvider(user.getOauthProvider());
        response.setIsEmailVerified(user.getIsEmailVerified());
        response.setIsActive(user.getIsActive());
        response.setSubscriptionTier(user.getSubscription() != null ? user.getSubscription().getTier() : null);
        response.setCreatedAt(user.getCreatedAt());
        response.setLastLogin(user.getLastLogin());

        if (user.getSettings() != null) {
            response.setSettings(mapToSettingsResponse(user.getSettings()));
        }

        return response;
    }

    @Override
    @Transactional(readOnly = true)
    public User getUserById(String userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
    }

    @Override
    @Transactional(readOnly = true)
    public User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
    }

    @Override
    public UserSettingsResponse updateUserSettings(String userId, UserSettingsUpdateRequest request) {
        UserSettings settings = userSettingsRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User settings not found"));

        if (request.getTimezone() != null) settings.setTimezone(request.getTimezone());
        if (request.getEmailNotificationsEnabled() != null) settings.setEmailNotificationsEnabled(request.getEmailNotificationsEnabled());
        if (request.getPushNotificationsEnabled() != null) settings.setPushNotificationsEnabled(request.getPushNotificationsEnabled());
        if (request.getDigestFrequency() != null) settings.setDigestFrequency(request.getDigestFrequency());
        if (request.getDigestTime() != null) settings.setDigestTime(request.getDigestTime());
        if (request.getAutoCategorizeEmails() != null) settings.setAutoCategorizeEmails(request.getAutoCategorizeEmails());
        if (request.getAutoExtractTasks() != null) settings.setAutoExtractTasks(request.getAutoExtractTasks());
        if (request.getAutoExtractBills() != null) settings.setAutoExtractBills(request.getAutoExtractBills());
        if (request.getAutoExtractCalendarEvents() != null) settings.setAutoExtractCalendarEvents(request.getAutoExtractCalendarEvents());
        if (request.getLanguage() != null) settings.setLanguage(request.getLanguage());
        if (request.getDateFormat() != null) settings.setDateFormat(request.getDateFormat());
        if (request.getTimeFormat() != null) settings.setTimeFormat(request.getTimeFormat());

        UserSettings savedSettings = userSettingsRepository.save(settings);
        return mapToSettingsResponse(savedSettings);
    }

    @Override
    public void updateLastLogin(String userId) {
        User user = getUserById(userId);
        user.updateLastLogin();
        userRepository.save(user);
    }

    @Override
    public void updateGoogleTokens(String userId, String accessToken, String refreshToken, Long expiresIn) {
        User user = getUserById(userId);
        user.setGoogleAccessToken(accessToken);
        user.setGoogleRefreshToken(refreshToken);
        user.setTokenExpiry(LocalDateTime.now().plusSeconds(expiresIn));
        userRepository.save(user);
    }

    @Override
    @Transactional(readOnly = true)
    public boolean isTokenExpired(String userId) {
        User user = getUserById(userId);
        return user.isTokenExpired();
    }

    private UserSettingsResponse mapToSettingsResponse(UserSettings settings) {
        UserSettingsResponse response = new UserSettingsResponse();
        response.setId(settings.getId());
        response.setTimezone(settings.getTimezone());
        response.setEmailNotificationsEnabled(settings.getEmailNotificationsEnabled());
        response.setPushNotificationsEnabled(settings.getPushNotificationsEnabled());
        response.setDigestFrequency(settings.getDigestFrequency());
        response.setDigestTime(settings.getDigestTime());
        response.setAutoCategorizeEmails(settings.getAutoCategorizeEmails());
        response.setAutoExtractTasks(settings.getAutoExtractTasks());
        response.setAutoExtractBills(settings.getAutoExtractBills());
        response.setAutoExtractCalendarEvents(settings.getAutoExtractCalendarEvents());
        response.setLanguage(settings.getLanguage());
        response.setDateFormat(settings.getDateFormat());
        response.setTimeFormat(settings.getTimeFormat());
        return response;
    }
}
