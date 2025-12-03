package com.gmailapp.security.oauth2;

import com.gmailapp.entities.User;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;
import com.gmailapp.repository.UserRepository;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.UUID;

@Service
public class CustomOAuth2UserService extends DefaultOAuth2UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public CustomOAuth2UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public OAuth2User loadUser(OAuth2UserRequest userRequest) throws OAuth2AuthenticationException {
        OAuth2User oAuth2User = super.loadUser(userRequest);
        
        processOAuth2User(userRequest, oAuth2User);
        
        return oAuth2User;
    }

    private void processOAuth2User(OAuth2UserRequest userRequest, OAuth2User oAuth2User) {
        Map<String, Object> attributes = oAuth2User.getAttributes();
        
        String email = (String) attributes.get("email");
        String googleId = (String) attributes.get("sub");
        String name = (String) attributes.get("name");
        String picture = (String) attributes.get("picture");
        
        System.out.println("OAuth2: Processing user with email: " + email);
        
        User user = userRepository.findByEmail(email).orElse(null);
        
        if (user == null) {
            System.out.println("OAuth2: Creating new user");
            // Create new user
            user = new User();
            user.setEmail(email);
            user.setOauthId(googleId);
            user.setOauthProvider("google");
            
            // Set a random password for OAuth users (they won't use it for login)
            user.setPassword(passwordEncoder.encode(UUID.randomUUID().toString()));
            
            // Parse full name into first and last name
            if (name != null && !name.isEmpty()) {
                String[] nameParts = name.split(" ", 2);
                user.setFirstName(nameParts[0]);
                if (nameParts.length > 1) {
                    user.setLastName(nameParts[1]);
                }
            }
            
            user.setProfilePictureUrl(picture);
            user.setIsEmailVerified(true);
            user.setIsActive(true);
        } else {
            System.out.println("OAuth2: Updating existing user");
            // Update existing user
            user.setOauthId(googleId);
            user.setOauthProvider("google");
            
            // Update name if provided
            if (name != null && !name.isEmpty()) {
                String[] nameParts = name.split(" ", 2);
                user.setFirstName(nameParts[0]);
                if (nameParts.length > 1) {
                    user.setLastName(nameParts[1]);
                }
            }
            
            user.setProfilePictureUrl(picture);
        }
        
        // Store OAuth2 tokens
        String accessToken = userRequest.getAccessToken().getTokenValue();
        user.setGoogleAccessToken(accessToken);
        
        if (userRequest.getAccessToken().getExpiresAt() != null) {
            user.setTokenExpiry(LocalDateTime.ofInstant(
                    userRequest.getAccessToken().getExpiresAt(), 
                    java.time.ZoneId.systemDefault()));
        }
        
        try {
            userRepository.save(user);
            System.out.println("OAuth2: User saved successfully");
        } catch (Exception e) {
            System.err.println("OAuth2: Error saving user: " + e.getMessage());
            e.printStackTrace();
            throw new OAuth2AuthenticationException("Failed to save user: " + e.getMessage());
        }
    }
}
